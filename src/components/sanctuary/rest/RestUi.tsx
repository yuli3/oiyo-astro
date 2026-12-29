// 2026-11-30: the rest tools every sanctuary scene shares (pomodoro, sound mix), and the actions
// of the photo-real scenes (fire, shore, fireworks…). Styled in styles/sanctuary.css by data-part.
import { Axe, Candy, Moon, MoveUpRight, Pause, Play, RotateCcw, SlidersHorizontal, Sparkles, Sun, Timer, Wind, X } from 'lucide-react';
import type { RestCopy } from './copy';
import type { AudioScene } from './audio';
import type { SeaSky, RestScene } from './engine';
import { BREAK_CHOICES, FOCUS_CHOICES, formatClock, type PomodoroState, type PowderId, type RestPrefs, type SoundLayer, type ToastLevel } from './rules';

export function RestTools({
  c, pomo, prefs, panel, setPanel, onToggleTimer, onReset, onLengths, onVolume, mainLabel, soundOn,
}: {
  c: RestCopy;
  pomo: PomodoroState;
  prefs: RestPrefs;
  panel: 'none' | 'timer' | 'mixer';
  setPanel: (p: 'none' | 'timer' | 'mixer') => void;
  onToggleTimer: () => void;
  onReset: () => void;
  onLengths: (focusMin: number, breakMin: number) => void;
  onVolume: (layer: SoundLayer, v: number) => void;
  mainLabel: string;
  soundOn: boolean;
}) {
  return <div data-part="rest-tools">
    <div data-part="rest-chips">
      <button type="button" onClick={() => setPanel(panel === 'timer' ? 'none' : 'timer')} aria-expanded={panel === 'timer'} aria-label={c.timer}>
        <Timer aria-hidden /> <span data-part="clock">{formatClock(pomo.left)}</span>{pomo.running && <i data-part="dot" aria-hidden />}
      </button>
      <button type="button" onClick={() => setPanel(panel === 'mixer' ? 'none' : 'mixer')} aria-expanded={panel === 'mixer'} aria-label={c.mixer}>
        <SlidersHorizontal aria-hidden />
      </button>
    </div>
    {panel !== 'none' && <div data-part="rest-panel" role="dialog" aria-label={panel === 'timer' ? c.timer : c.mixer}>
      <div data-part="rest-panel-head">
        <strong>{panel === 'timer' ? c.timer : c.mixer}</strong>
        <button type="button" onClick={() => setPanel('none')} aria-label={c.close}><X aria-hidden /></button>
      </div>
      {panel === 'timer' ? <>
        <div data-part="rest-clock">
          <small>{pomo.mode === 'focus' ? c.focus : c.rest}</small>
          <b>{formatClock(pomo.left)}</b>
          <small>{c.rounds(pomo.rounds)}</small>
        </div>
        <div data-part="rest-row">
          <button type="button" data-part="primary" onClick={onToggleTimer}>{pomo.running ? <Pause aria-hidden /> : <Play aria-hidden />} {pomo.running ? c.pause : c.start}</button>
          <button type="button" onClick={onReset}><RotateCcw aria-hidden /> {c.reset}</button>
        </div>
        <fieldset><legend>{c.focus} ({c.minutes})</legend>
          <div data-part="rest-grid">{FOCUS_CHOICES.map(m => <button key={m} type="button" aria-pressed={prefs.focusMin === m} onClick={() => onLengths(m, prefs.breakMin)}>{m}</button>)}</div>
        </fieldset>
        <fieldset><legend>{c.rest} ({c.minutes})</legend>
          <div data-part="rest-grid">{BREAK_CHOICES.map(m => <button key={m} type="button" aria-pressed={prefs.breakMin === m} onClick={() => onLengths(prefs.focusMin, m)}>{m}</button>)}</div>
        </fieldset>
      </> : <>
        {(['main', 'crickets', 'rain', 'wind'] as SoundLayer[]).map(layer => <label key={layer} data-part="rest-slider">
          <span><span>{layer === 'main' ? mainLabel : c.layers[layer]}</span><span>{Math.round(prefs.volumes[layer] * 100)}</span></span>
          <input type="range" min={0} max={1} step={0.05} value={prefs.volumes[layer]} onChange={e => onVolume(layer, Number(e.target.value))} />
        </label>)}
        {!soundOn && <small>{c.tapForSound}</small>}
      </>}
    </div>}
  </div>;
}

export function mainLabelFor(c: RestCopy, scene: AudioScene | 'temple'): string {
  return c.mains[scene];
}

export function RestActions({
  c, scene, sky, setSky, logs, holding, onLog, onHold, onPowder, powder, onStone, best, onLaunch, hint, message, mallowLevel, night, setNight, onGust,
}: {
  c: RestCopy;
  scene: RestScene;
  sky: SeaSky;
  setSky: (s: SeaSky) => void;
  logs: number;
  holding: boolean;
  onLog: () => void;
  onHold: (on: boolean) => void;
  onPowder: () => void;
  powder: PowderId | null;
  onStone: () => void;
  best: number;
  onLaunch: () => void;
  hint: boolean;
  message: string | null;
  mallowLevel: ToastLevel | null;
  night: boolean;
  setNight: (n: boolean) => void;
  onGust: () => void;
}) {
  const sceneHint = scene === 'fire' ? c.fireHint : scene === 'water' ? c.swipeHint : c.hints[scene as keyof RestCopy['hints']];
  return <div data-part="rest-actions">
    <p data-part="rest-message" aria-live="polite">{message ?? (holding && mallowLevel ? c.toast[mallowLevel] : '')}</p>
    {hint && sceneHint && <p data-part="rest-hint">{sceneHint}</p>}
    {scene === 'fire' && <div data-part="rest-row">
      <button type="button" onClick={onLog}><Axe aria-hidden /> {c.log}{logs > 0 && <small>{c.logs(logs)}</small>}</button>
      <button
        type="button"
        data-part="hold"
        aria-pressed={holding}
        aria-label={`${c.mallow} — ${c.mallowHold}`}
        onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); onHold(true); }}
        onPointerUp={() => onHold(false)}
        onPointerCancel={() => onHold(false)}
        onKeyDown={e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) onHold(true); }}
        onKeyUp={e => { if (e.key === ' ' || e.key === 'Enter') onHold(false); }}
        onContextMenu={e => e.preventDefault()}
      ><Candy aria-hidden /> {c.mallow}</button>
      <button type="button" onClick={onPowder}><Sparkles aria-hidden /> {c.powder}{powder && <small>{c.powders[powder].split(' ')[0]}</small>}</button>
    </div>}
    {(scene === 'water' || scene === 'dawn') && <div data-part="rest-row">
      {scene === 'water' && (['sunset', 'night'] as const).map(s => <button key={s} type="button" aria-pressed={sky === s} onClick={() => setSky(s)}>
        {s === 'sunset' ? <Sun aria-hidden /> : <Moon aria-hidden />} {s === 'sunset' ? c.sunset : c.night}
      </button>)}
      <button type="button" onClick={onStone}><MoveUpRight aria-hidden /> {c.stone}{best > 0 && <small>{c.best(best)}</small>}</button>
    </div>}
    {(scene === 'blossom' || scene === 'maple') && <div data-part="rest-row">
      {scene === 'blossom' && ([false, true] as const).map(n => <button key={String(n)} type="button" aria-pressed={night === n} onClick={() => setNight(n)}>
        {n ? <Moon aria-hidden /> : <Sun aria-hidden />} {n ? c.blossomNight : c.day}
      </button>)}
      <button type="button" onClick={onGust} aria-label={c.hints[scene]}><Wind aria-hidden /></button>
    </div>}
    {scene === 'fireworks' && <div data-part="rest-row">
      <button type="button" onClick={onLaunch}><Sparkles aria-hidden /> {c.launch}</button>
    </div>}
  </div>;
}
