import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { Locale } from '../../i18n';
import { sanctuaryCopy } from './copy';
import '../../styles/sanctuary.css';
import { canUseWebGL } from './webgl';
import { LANTERN_COLORS, MAX_LANTERNS } from './TempleRituals';
import { SPOTS, type Spot } from './walk';
import { SanctuarySound, type SanctuaryScene } from './sounds';
import { prefersReducedMotion } from '@/hooks/useMotion';
// 2026-11-30: 불멍·물멍 (Ember & Tide from game.oiyo.net) joined the sanctuary, and every scene
// but the temple became a photo-real shader scene (CHOSEUN: "불멍 물멍을 온라인 산사 시리즈랑 병합",
// "기존 것들도 다 실사 느낌으로 수정"). The pomodoro and the sound mix are shared by all scenes.
import { REST_COPY } from './rest/copy';
import { AUDIO_SCENE, REST_SCENES, RestEngine, readBest, type RestScene, type SeaSky } from './rest/engine';
import type { RestAudio } from './rest/audio';
import { RestActions, RestTools } from './rest/RestUi';
import { BamtiChestnut } from './rest/BamtiChestnut';
import { REST_PREFS_KEY, createPomodoro, formatClock, mallowStars, parsePrefs, resetPomodoro, setPomodoroLengths, tickPomodoro, toastLevel, type PowderId, type RestPrefs, type SoundLayer, type ToastLevel } from './rest/rules';

function readPrefs(): RestPrefs {
  try { return parsePrefs(localStorage.getItem(REST_PREFS_KEY)); } catch { return parsePrefs(null); }
}
const isRest = (s: SanctuaryScene): s is RestScene => s !== 'temple';

const LANTERN_KEY = 'oiyo-sanctuary-lanterns';
function loadLanterns(): number[] {
  try {
    const v = JSON.parse(localStorage.getItem(LANTERN_KEY) || '[]');
    return Array.isArray(v) ? v.filter((n): n is number => Number.isInteger(n) && n >= 0 && n < LANTERN_COLORS.length).slice(-MAX_LANTERNS) : [];
  } catch { return []; }
}
function saveLanterns(v: number[]) { try { localStorage.setItem(LANTERN_KEY, JSON.stringify(v)); } catch { /* private mode: keep in memory only */ } }

const Scene3D = lazy(() => import('./SanctuaryScene3D'));

type Scene = SanctuaryScene;
type Status = 'solo' | 'connecting' | 'connected' | 'offline' | 'unavailable';
type Member = {id:string;seat:number};
type Gesture = 'greet' | 'bow' | 'petal';
const SCENES: Scene[] = ['temple','fire','water','rain','snow','fireflies','dawn','fireworks','cosmos','blossom','maple'];
// 2026-11-13: the deployed room server only knows the first five scenes (workers/sanctuary/protocol.mjs SCENES).
// Newer themes share a room with an older one, so resting together works without redeploying the worker.
const ROOM_SCENE: Partial<Record<Scene,Scene>> = {rain:'water',fireflies:'water',snow:'temple',dawn:'cosmos',blossom:'cosmos',maple:'temple'};
// 2026-12-10 (CHOSEUN: "UIUX가 배경 감상에 방해되지 않도록"): in the photo-real scenes the page's text and
// buttons fade out after a few quiet seconds and come back on any touch, key or scroll.
const IDLE_MS = 4000;
const SYMBOLS = {greet:'👋',bow:'🙏',petal:'🌸'};
const PROTOCOL = 'oiyo-sanctuary-v1';

export default function Sanctuary({locale}:{locale:Locale}) {
  const t = sanctuaryCopy[locale];
  const rc = REST_COPY[locale] ?? REST_COPY.en;
  const [scene,setScene] = useState<Scene>('temple');
  // A link can open a scene directly: /labs/sanctuary?scene=fire (game.oiyo.net/ember-tide redirects here).
  useEffect(()=>{
    const q=new URLSearchParams(location.search).get('scene');
    if(q && (SCENES as string[]).includes(q))setScene(q as Scene);
  },[]);
  const [together,setTogether] = useState(false);
  const [room,setRoom] = useState(0);
  const [hidden,setHidden] = useState(false);
  const [status,setStatus] = useState<Status>('solo');
  const [members,setMembers] = useState<Member[]>([]);
  const [self,setSelf] = useState('');
  const [reaction,setReaction] = useState<{member:string;gesture:Gesture;id:string}|null>(null);
  const [message,setMessage] = useState('');
  const [retry,setRetry] = useState(0);
  const roomScene = ROOM_SCENE[scene] ?? scene;
  const [sound,setSound] = useState(false);
  const rest = useRef<RestEngine|null>(null);
  const restAudio = useRef<RestAudio|null>(null);
  const restCanvas = useRef<HTMLCanvasElement|null>(null);
  const [restFailed,setRestFailed] = useState(false);
  const [prefs,setPrefs] = useState<RestPrefs>(()=>parsePrefs(null));
  const [pomo,setPomo] = useState(()=>createPomodoro());
  const [panel,setPanel] = useState<'none'|'timer'|'mixer'>('none');
  const [restMsg,setRestMsg] = useState<string|null>(null);
  const [logs,setLogs] = useState(0);
  const [holding,setHolding] = useState(false);
  const [mallowLevel,setMallowLevel] = useState<ToastLevel|null>(null);
  const [powder,setPowder] = useState<PowderId|null>(null);
  const [best,setBest] = useState(0);
  const [hint,setHint] = useState(true);
  const [blossomNight,setBlossomNight] = useState(false);
  const [idle,setIdle] = useState(false);
  const [scrolled,setScrolled] = useState(false);
  // 3D whenever WebGL works; reduced-motion and data-saver visitors get the still illustration.
  // 2026-11-13: the manual "view illustration" switch was removed (CHOSEUN: "그림으로 보기는 빼도 될 것 같아요"); the choice is automatic.
  const [view3d,setView3d] = useState(false);
  // 2026-11-09: device-only rituals in the temple scene.
  const [lanterns,setLanterns] = useState<number[]>([]);
  const [ring,setRing] = useState(0);
  useEffect(()=>{setLanterns(loadLanterns());},[]);
  // 2026-11-10: the visitor's 밤톨 walks between spots; walking into the hall fades to the interior.
  const [spot,setSpot] = useState<Spot>('yard');
  const [inside,setInside] = useState(false);
  const [bows,setBows] = useState(0);
  const [fading,setFading] = useState(false);
  const fadeTimer = useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
  useEffect(()=>()=>clearTimeout(fadeTimer.current),[]);
  useEffect(()=>{ if(scene!=='temple'||!view3d){clearTimeout(fadeTimer.current);setFading(false);setInside(false);setSpot('yard');} },[scene,view3d]);
  const socket = useRef<WebSocket|null>(null);
  const audio = useRef<AudioContext|null>(null);
  const sounds = useRef<SanctuarySound|null>(null);
  const recent = useRef(new Set<string>());
  const lastAction = useRef(0);

  useEffect(()=>{
    setMembers([]);setSelf('');setReaction(null);setMessage('');recent.current.clear();
    if (!together) {setStatus('solo');return;}
    // 2026-11-09: production shares oiyo.net's origin under /sanctuary-api; previews and other hosts stay solo.
    const endpoint = import.meta.env.PUBLIC_SANCTUARY_ENDPOINT
      || (location.hostname === 'oiyo.net' ? `${location.origin}/sanctuary-api`
      : ['localhost','127.0.0.1'].includes(location.hostname) ? 'http://127.0.0.1:8791' : '');
    if (!endpoint) {setStatus('unavailable');return;}
    let disposed=false;
    let timer:ReturnType<typeof setTimeout>|undefined;
    let failures=0;
    const abort = new AbortController();
    async function connect() {
      if(disposed)return;
      setStatus('connecting');setMembers([]);setSelf('');
      try {
        const session = new URL(`${endpoint.replace(/\/$/,'')}/session`);
        session.searchParams.set('scene',roomScene);session.searchParams.set('room',String(room));
        const result = await fetch(session,{method:'POST',credentials:'omit',signal:AbortSignal.any([abort.signal, AbortSignal.timeout(8000)])});
        if(!result.ok) throw new Error('session');
        const data = await result.json();
        if(disposed)return;
        const url = new URL(`${endpoint.replace(/\/$/,'')}/connect`);url.protocol=url.protocol==='https:'?'wss:':'ws:';
        const ws = new WebSocket(url,[PROTOCOL,`ticket.${data.ticket}`]);
        socket.current=ws;
        ws.onmessage = event=>{
          if(disposed || socket.current!==ws)return;
          try {
            const m=JSON.parse(event.data);
            if(m.v!==1)return;
            if(m.type==='welcome'){setSelf(m.self);setStatus('connected');failures=0;}
            if(m.type==='snapshot'){
              setMembers(m.members);
              if(m.event && !recent.current.has(m.event.id)){
                recent.current.add(m.event.id);
                if(recent.current.size>100)recent.current.delete(recent.current.values().next().value!);
                setReaction(m.event);
              }
            }
            if(m.type==='error')setMessage(m.code==='occupied'?t.occupied:t.cooldown);
          } catch {setMessage(t.cooldown);}
        };
        ws.onclose=()=>{
          if(disposed || socket.current!==ws)return;
          socket.current=null;setMembers([]);setSelf('');setReaction(null);setStatus('offline');
          if(failures++<3)timer=setTimeout(connect,Math.min(8000,1000*2**failures));
        };
        ws.onerror=()=>{ if(!disposed)setStatus('offline'); };
      } catch {
        if(!disposed){setStatus('offline');if(failures++<3)timer=setTimeout(connect,Math.min(8000,1000*2**failures));}
      }
    }
    void connect();
    return ()=>{disposed=true;abort.abort();if(timer)clearTimeout(timer);socket.current?.close(1000,'leaving');socket.current=null;};
  },[together,roomScene,room,retry,t]);

  useEffect(()=>{
    if(!reaction)return;
    const timer=setTimeout(()=>setReaction(null),2200);
    return ()=>clearTimeout(timer);
  },[reaction]);
  useEffect(()=>()=>{void audio.current?.close();},[]);
  useEffect(()=>{
    const ok=canUseWebGL();
    const reduce=prefersReducedMotion();
    const saveData=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData===true;
    setView3d(ok && !reduce && !saveData);
  },[]);

  function act(type:'gesture'|'seat',value:Gesture|number) {
    if(Date.now()-lastAction.current<750){setMessage(t.cooldown);return;}
    lastAction.current=Date.now();setMessage('');
    const id=crypto.randomUUID();
    if(together){
      if(socket.current?.readyState!==WebSocket.OPEN || status!=='connected')return;
      socket.current.send(JSON.stringify(type==='gesture'?{id,type,gesture:value}:{id,type,seat:value}));
    } else if(type==='gesture')setReaction({id,member:'solo',gesture:value as Gesture});
    if(value==='petal')rest.current?.gust();
  }
  async function toggleSound() {
    if(sound){setSound(false);await audio.current?.suspend();return;}
    try {
      audio.current??=new AudioContext();
      if(!restAudio.current){
        const {RestAudio}=await import('./rest/audio');
        const a=new RestAudio(audio.current);
        for(const k of Object.keys(prefs.volumes) as SoundLayer[])a.setVolume(k,prefs.volumes[k]);
        a.setScene(isRest(scene)?AUDIO_SCENE[scene]:'quiet');
        a.setFuel(rest.current?.fuel??0.7);
        a.start(performance.now()/1000);
        restAudio.current=a;
      }
      // Recorded loops ride the mixer's scene-sound bus.
      sounds.current??=new SanctuarySound(audio.current,restAudio.current.mainInput??audio.current.destination);
      await audio.current.resume();setSound(true);
    } catch {setSound(false);}
  }
  const restSound=useCallback(async()=>sound?restAudio.current:null,[sound]);
  const restSoundRef=useRef(restSound);
  useEffect(()=>{restSoundRef.current=restSound;},[restSound]);
  useEffect(()=>()=>restAudio.current?.dispose(),[]);
  // Saved timer lengths and mix.
  useEffect(()=>{const p=readPrefs();setPrefs(p);setPomo(createPomodoro(p.focusMin,p.breakMin));setBest(readBest());},[]);
  useEffect(()=>{
    try{localStorage.setItem(REST_PREFS_KEY,JSON.stringify(prefs));}catch{/* storage may be unavailable */}
    for(const k of Object.keys(prefs.volumes) as SoundLayer[])restAudio.current?.setVolume(k,prefs.volumes[k]);
    rest.current?.setSky(prefs.sky);
  },[prefs]);
  useEffect(()=>{ restAudio.current?.setScene(isRest(scene)?AUDIO_SCENE[scene]:'quiet'); rest.current?.setScene(isRest(scene)?scene:'fire'); setHint(true); setRestMsg(null); },[scene]);
  // The photo-real renderer lives while a rest scene is showing.
  const restOn=view3d&&isRest(scene);
  useEffect(()=>{rest.current?.setNight(blossomNight);},[blossomNight]);
  useEffect(()=>{
    if(!restOn){setIdle(false);return;}
    let timer:ReturnType<typeof setTimeout>|undefined;
    const arm=()=>{clearTimeout(timer);timer=setTimeout(()=>{
      // Stay visible while the visitor reads further down, a panel is open, or a field has focus.
      const busy=window.scrollY>80||!!document.querySelector('[data-part="rest-panel"]')||(document.activeElement instanceof HTMLElement&&document.activeElement.matches('input,select'));
      if(busy)arm();else setIdle(true);
    },IDLE_MS);};
    const wake=()=>{setIdle(false);setScrolled(window.scrollY>120);arm();};
    const events=['pointermove','pointerdown','keydown','wheel','touchstart','scroll'] as const;
    for(const e of events)window.addEventListener(e,wake,{passive:true});
    wake();
    return ()=>{clearTimeout(timer);for(const e of events)window.removeEventListener(e,wake);};
  },[restOn]);
  useEffect(()=>{
    const canvas=restCanvas.current;
    if(!restOn||!canvas)return;
    const engine=new RestEngine(canvas,()=>restSoundRef.current(),{
      logs:n=>setLogs(n),
      landed:(skips,b)=>{setBest(b);setRestMsg(skips>0?rc.skips(skips):rc.plop);},
    });
    rest.current=engine;
    engine.setSky(readPrefs().sky);
    engine.setNight(blossomNight);
    void engine.start(isRest(scene)?scene:'fire').then(ok=>{
      if(!ok){setRestFailed(true);return;}
      engine.preload(REST_SCENES);
    });
    return ()=>{engine.dispose();if(rest.current===engine)rest.current=null;};
    // The engine follows scene changes itself (effect above); recreate it only when it turns on or off.
  },[restOn,restFailed]);
  useEffect(()=>{ if(!restMsg)return; const id=setTimeout(()=>setRestMsg(null),2600); return ()=>clearTimeout(id); },[restMsg]);
  useEffect(()=>{ if(!holding)return; const id=setInterval(()=>setMallowLevel(toastLevel(rest.current?.mallowState.toast??0)),250); return ()=>clearInterval(id); },[holding]);
  // Pomodoro on the wall clock, so a throttled background tab stays right.
  useEffect(()=>{
    if(!pomo.running)return;
    let last=Date.now();
    const id=setInterval(()=>{
      const n=Date.now();const dt=(n-last)/1000;last=n;
      setPomo(p=>{const tick=tickPomodoro(p,dt);if(tick.switched){restAudio.current?.bell(tick.switched==='break'?2:1);setRestMsg(tick.switched==='break'?rc.focusDone:rc.breakDone);}return tick.state;});
    },250);
    return ()=>clearInterval(id);
  },[pomo.running,rc]);
  useEffect(()=>{
    const base=document.title.replace(/^⏱ \d\d:\d\d [^·]+· /,'');
    document.title=pomo.running?`⏱ ${formatClock(pomo.left)} ${pomo.mode==='focus'?rc.focus:rc.rest} · ${base}`:base;
  },[pomo.running,pomo.left,pomo.mode,rc]);
  function holdMallow(on:boolean){
    const e=rest.current;if(!e)return;
    if(on){e.holdMallow(true);setHolding(true);setMallowLevel('raw');return;}
    if(!holding)return;
    e.holdMallow(false);setHolding(false);setMallowLevel(null);
    const m=e.mallowState;
    if(e.mallowReady&&m.toast>0.3){setRestMsg(m.burning?rc.burning:rc.toast[toastLevel(m.toast)]);if(mallowStars(m.toast)===3)e.poke();}
  }
  const restPointer={
    onPointerDown:(e:React.PointerEvent)=>{ if(!(e.target as HTMLElement).closest('button,select,a,input,label'))rest.current?.pointerDown(e); },
    onPointerMove:(e:React.PointerEvent)=>rest.current?.pointerMove(e),
    onPointerUp:(e:React.PointerEvent)=>{ const f=rest.current?.pointerUp(e); if(f)setHint(false); },
    onPointerCancel:()=>rest.current?.pointerCancel(),
  };
  // 2026-11-12: ambient loops follow the scene while sound is on. Slots without a file are skipped (see sounds.ts).
  useEffect(()=>{ if(sound)void sounds.current?.setScene(scene); },[sound,scene]);
  async function tap() {
    const ctx=audio.current;
    if(!sound || !ctx || ctx.state!=='running')return;
    if(await sounds.current?.hit('moktak'))return;
    // 2026-11-02: a local synthesis preview; no claim that this is an authentic moktak recording. Fallback when the moktak slot has no file.
    const now=ctx.currentTime;
    for(const [frequency,level] of [[510,0.05],[980,0.025]]){
      const osc=ctx.createOscillator(),gain=ctx.createGain();
      osc.type='sine';osc.frequency.value=frequency;
      gain.gain.setValueAtTime(level,now);gain.gain.exponentialRampToValueAtTime(0.0001,now+0.45);
      osc.connect(gain);gain.connect(ctx.destination);osc.start(now);osc.stop(now+0.46);
    }
  }
  function hang(color:number){
    setLanterns(prev=>{const next=[...prev,color].slice(-MAX_LANTERNS);saveLanterns(next);return next;});
  }
  async function strike(){
    setRing(n=>n+1);
    const ctx=audio.current;
    if(!sound || !ctx || ctx.state!=='running')return;
    // A recorded bell, once the bell slot is filled; until then the synthesized one below.
    if(await sounds.current?.hit('bell',0.55))return;
    // Synthesized bronze bell: inharmonic partials, a slightly detuned pair for the slow beating (맥놀이), long decay.
    // Delayed to land when the wooden striker meets the bell in the 3D scene.
    const now=ctx.currentTime+0.55;
    const master=ctx.createGain();master.gain.value=0.9;master.connect(ctx.destination);
    for(const [frequency,level,decay] of [[98,0.09,9],[98.7,0.07,9],[196.5,0.035,6],[270,0.03,4.5],[530,0.018,2.5],[880,0.01,1.2]] as const){
      const osc=ctx.createOscillator(),gain=ctx.createGain();
      osc.type='sine';osc.frequency.value=frequency;
      gain.gain.setValueAtTime(0.0001,now);gain.gain.exponentialRampToValueAtTime(level,now+0.01);gain.gain.exponentialRampToValueAtTime(0.0001,now+decay);
      osc.connect(gain);gain.connect(master);osc.start(now);osc.stop(now+decay+0.05);
    }
  }
  function fadeThen(next:()=>void){
    clearTimeout(fadeTimer.current);
    setFading(true);
    fadeTimer.current=setTimeout(()=>{next();fadeTimer.current=setTimeout(()=>setFading(false),80);},600);
  }
  function arrive(at:Spot){ if(at==='hall'&&!inside)fadeThen(()=>setInside(true)); }
  function leaveHall(){ fadeThen(()=>{setInside(false);setSpot('yard');}); }
  function bowOnce(){ setBows(n=>n+1); tap(); }
  const visible=hidden?members.filter(m=>m.id===self):members;
  const desc={fire:t.firedesc,water:t.waterdesc,rain:t.raindesc,snow:t.snowdesc,fireflies:t.firefliesdesc,dawn:t.dawndesc,fireworks:t.fireworksdesc,cosmos:t.cosmosdesc,blossom:t.blossomdesc,maple:t.mapledesc,temple:''}[scene];
  const bamti=restOn&&!restFailed&&(scene==='blossom'||scene==='maple');
  return <div data-sanctuary="" data-scene={scene} data-3d={view3d} data-idle={idle} data-pomo={pomo.running}>
    <div data-part="landscape" aria-hidden="true">{view3d&&scene==='temple'&&<Suspense fallback={null}><Scene3D scene={scene} lanterns={lanterns} ring={ring} spot={spot} inside={inside} bows={bows} onArrive={arrive} /></Suspense>}{view3d&&isRest(scene)&&!restFailed&&<canvas ref={restCanvas} data-part="rest-canvas" />}<div data-part="fade" data-on={fading} /></div>
    <div data-part="veil" aria-hidden="true" />
    {bamti&&<div data-part="bamti-spot" data-away={scrolled}><BamtiChestnut pose={scene==='maple'?'maple':blossomNight?'night':'blossom'} name={rc.bamti.name} lines={scene==='maple'?rc.bamti.maple:blossomNight?rc.bamti.night:rc.bamti.blossom} reduced={prefersReducedMotion()} /></div>}
    <main data-part="shell">
      <header data-part="heading">
        <a href={`/${locale}/`} data-part="home">← {t.back}</a>
        <p data-part="eyebrow">{t.eyebrow}</p><h1>{t.title}</h1><p>{t.lead}</p>
        <RestTools c={rc} pomo={pomo} prefs={prefs} panel={panel} setPanel={setPanel} soundOn={sound}
          mainLabel={rc.mains[isRest(scene)?AUDIO_SCENE[scene]:'temple']}
          onToggleTimer={()=>setPomo(p=>({...p,running:!p.running}))} onReset={()=>setPomo(p=>resetPomodoro(p))}
          onLengths={(f,b)=>{setPrefs(p=>({...p,focusMin:f,breakMin:b}));setPomo(p=>setPomodoroLengths(p,f,b));}}
          onVolume={(layer,v)=>setPrefs(p=>({...p,volumes:{...p.volumes,[layer]:v}}))} />
      </header>
      <nav data-part="switch" aria-label={t.eyebrow}>
        {SCENES.map((value,i)=><button key={value} type="button" aria-pressed={scene===value} onClick={()=>setScene(value)}>{t.scenes[i]}</button>)}
      </nav>
      <section data-part="space" data-rest={restOn&&!restFailed} aria-label={t.scenes[SCENES.indexOf(scene)]} {...(restOn?restPointer:{})}>
        {!view3d&&scene==='fire'&&<div data-part="fire" aria-hidden="true"><span>✦</span><span>✦</span><span>✦</span></div>}
        {!view3d&&scene==='water'&&<div data-part="ripples" aria-hidden="true">◯<span>◯</span></div>}
        <p data-part="scene-note">{desc}</p>
        {restOn&&!restFailed&&isRest(scene)&&<RestActions c={rc} scene={scene} sky={prefs.sky} setSky={(s:SeaSky)=>setPrefs(p=>({...p,sky:s}))} night={blossomNight} setNight={setBlossomNight} onGust={()=>rest.current?.gust()} logs={logs} holding={holding}
          onLog={()=>rest.current?.addLog()} onHold={holdMallow} onPowder={()=>{const p=rest.current?.nextPowder();if(p){setPowder(p);setRestMsg(rc.powders[p]);}}} powder={powder}
          onStone={()=>{if(rest.current?.quickThrow())setHint(false);}} best={best} onLaunch={()=>rest.current?.launch()} hint={hint} message={restMsg} mallowLevel={mallowLevel} />}
        {view3d&&scene==='temple'&&inside&&<div data-part="rituals" aria-label={t.hallTitle}>
          <p data-part="ritual-title">{t.hallTitle}</p>
          <div data-part="walk"><button type="button" onClick={bowOnce}>🙏 {t.bowOnce}</button><button type="button" onClick={leaveHall}>{t.leave}</button></div>
          <small>{t.hallHint}</small>
        </div>}
        {view3d&&scene==='temple'&&!inside&&<div data-part="rituals" aria-label={t.rituals}>
          <p data-part="ritual-title">{t.walk}</p>
          <div data-part="walk">{SPOTS.map((value,i)=><button key={value} type="button" aria-pressed={spot===value} disabled={fading} onClick={()=>setSpot(value)}>{t.spots[i]}</button>)}</div>
          <p data-part="ritual-title">{t.lantern} <small>{t.lanternCount} {lanterns.length}/{MAX_LANTERNS}</small></p>
          <div data-part="swatches">{LANTERN_COLORS.map((color,i)=><button key={color} type="button" aria-label={`${t.lantern}: ${t.lanternColors[i]}`} data-swatch={i} onClick={()=>hang(i)}><span aria-hidden="true" /></button>)}
            <button type="button" data-part="bell" onClick={()=>void strike()}>🔔 {t.bell}</button>
            {lanterns.length>0&&<button type="button" data-part="clear" onClick={()=>{setLanterns([]);saveLanterns([]);}}>{t.lanternClear}</button>}</div>
          <small>{t.lanternHint}</small>
        </div>}
        {!(restOn&&!together)&&<div data-part="seats" aria-label={t.seat}>
          {Array.from({length:12},(_,seat)=>{
            const member=visible.find(m=>m.seat===seat);
            const isSelf=together?member?.id===self:seat===5;
            const occupied=!!member || isSelf;
            const currentReaction=reaction && (together?reaction.member===member?.id:seat===5);
            return <button type="button" key={seat} data-part="seat" data-occupied={occupied} disabled={!together || status!=='connected' || !!members.find(m=>m.seat===seat)} aria-label={`${t.seat} ${seat+1}: ${isSelf?t.self:member?t.guest:t.empty}`} onClick={()=>act('seat',seat)}>
              {occupied?<><span data-part="chestnut" aria-hidden="true">●<i>• •</i><b>⌣</b></span><small>{isSelf?t.self:t.guest}</small></>:<><span aria-hidden="true">·</span><small>{t.sit}</small></>}
              {currentReaction&&<span data-part="reaction" role="img" aria-label={t[reaction.gesture]}>{SYMBOLS[reaction.gesture]}</span>}
            </button>;
          })}
        </div>}
      </section>
      <section data-part="panel" aria-label={t.together}>
        <div data-part="mode">
          <button type="button" aria-pressed={!together} onClick={()=>setTogether(false)}>{t.solo}</button>
          <button type="button" aria-pressed={together} onClick={()=>setTogether(true)}>{t.together}</button>
          {together&&<label>{t.room} <select value={room} onChange={e=>setRoom(Number(e.target.value))}>{Array.from({length:8},(_,n)=><option key={n} value={n}>{n+1}</option>)}</select></label>}
        </div>
        <p data-part="status" role="status" data-status={status}>{t.statuses[status]} {status==='connected'&&<strong>{t.count}: {members.length}</strong>}</p>
        {(status==='offline'||status==='unavailable')&&<button type="button" onClick={()=>setRetry(n=>n+1)}>{t.retry}</button>}
        <div data-part="actions">
          {(['greet','bow','petal'] as const).map(gesture=><button key={gesture} type="button" disabled={together&&status!=='connected'} onClick={()=>act('gesture',gesture)}><span aria-hidden="true">{SYMBOLS[gesture]}</span> {t[gesture]}</button>)}
          {together&&<button type="button" aria-pressed={hidden} onClick={()=>setHidden(!hidden)}>{hidden?t.show:t.hide}</button>}
        </div>
        <p>{t.help}</p><p role="status">{message}</p>
        <div data-part="sound"><button type="button" aria-pressed={sound} onClick={()=>void toggleSound()}>{sound?t.soundOff:t.soundOn}</button><button type="button" disabled={!sound} onClick={()=>void tap()}>{t.tap}</button><small>{t.soundNote}</small></div>
      </section>
      <footer data-part="footnote"><p>{t.notice}</p>{view3d&&scene==='temple'&&<><p>{t.bellNote}</p><p>{t.heritage}</p>{inside&&<p>{t.hallNote}</p>}</>}{view3d&&isRest(scene)&&<p>{t.photoNote}</p>}<p>{t.privacy}</p><p>{view3d?t.art3d:t.art}</p></footer>
    </main>
  </div>;
}
