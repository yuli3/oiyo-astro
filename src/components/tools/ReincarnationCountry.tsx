import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "../../i18n";
import {
  BIRTH_YEARS,
  BIRTHS_BY_YEAR_SOURCE,
  CURRENT_BIRTH_YEAR,
  REINCARNATION_COUNTRIES,
  REINCARNATION_HISTORY_KEY,
  REINCARNATION_META,
  appendHistory,
  birthsIn,
  byIso2,
  countriesFromIso2,
  countryRank,
  countryShare,
  defaultHomeIso2,
  countryNameRank,
  displayCountryName,
  formatShareIso2,
  oneIn,
  parseBirthYear,
  parseHistory,
  parseShareIso2,
  pickMany,
  CONTINENTS,
  matchesContinent,
  parseContinent,
  ranked,
  tallyIso3,
  vsHome,
  type BirthYear,
  type Continent,
  type ReincarnationCountry as Country,
  type ReincarnationHistoryEntry,
  type WeightMode,
} from "../../lib/reincarnation";
import { birthsPerSecond, dotValue } from "../../lib/reincarnation-particles";
import { useReducedMotion } from "../../hooks/useMotion";
import { sameSecondBirths } from "../../lib/reincarnation-life";
import ReincarnationGlobe from "./ReincarnationGlobe";
import CountryFlag from "./CountryFlag";
import ReincarnationLife from "./ReincarnationLife";
import PhysicsJar from "../visual/PhysicsJar";
import { deliverReincarnationShare } from "../../lib/reincarnation-share";
import { gaEvent } from "../../lib/analytics/ga-event";

interface Props {
  locale: Locale;
}

const COPY = {
  roll: { ko: "환생하기", en: "Reincarnate", ja: "転生する", zh: "投胎", fr: "Réincarner", es: "Reencarnar" },
  again: { ko: "다시", en: "Again", ja: "もう一度", zh: "再来一次", fr: "Encore", es: "Otra vez" },
  births: { ko: "신생아", en: "Births", ja: "新生児", zh: "新生儿", fr: "Naissances", es: "Nacimientos" },
  population: { ko: "인구", en: "Population", ja: "人口", zh: "人口", fr: "Population", es: "Población" },
  times: { ko: "횟수", en: "Draws", ja: "回数", zh: "次数", fr: "Tirages", es: "Veces" },
  birthChance: { ko: "신생아 기준", en: "If born today", ja: "新生児基準", zh: "按新生儿", fr: "Si né aujourd'hui", es: "Si naciera hoy" },
  popChance: { ko: "인구 기준", en: "If living today", ja: "人口基準", zh: "按人口", fr: "Si vivant aujourd'hui", es: "Si viviera hoy" },
  source: { ko: "출처", en: "Source", ja: "出典", zh: "来源", fr: "Source", es: "Fuente" },
  empty: { ko: "가중치를 고르고 환생하거나, 나라를 찾아 확률을 보세요.", en: "Pick a weight and reincarnate, or look up a country.", ja: "重みを選んで転生するか、国を検索して確率を見てください。", zh: "选择权重后投胎，或搜索国家看概率。", fr: "Choisissez un poids, ou cherchez un pays.", es: "Elige un peso o busca un país." },
  spin: { ko: "지구 돌리기", en: "Spin globe", ja: "地球を回す", zh: "转动地球", fr: "Tourner le globe", es: "Girar el globo" },
  // 2026-12-15 (고찰 R3): 조회의 63.5%가 모이는 곳인데 두 지도로 가는 길이 없었다.
  circleBridge: { ko: "우리 모임은 다음 생에 어디서 만날까?", en: "Where will your group meet in the next life?", ja: "私たちの仲間は来世どこで会う？", zh: "我们这群人下辈子在哪儿相见？", fr: "Où votre groupe se retrouvera-t-il dans une autre vie ?", es: "¿Dónde se encontrará tu grupo en la próxima vida?" },
  circleBridgeSub: { ko: "친구들 생일로 우리 모임 원 그리기 · 한 줄 모임 이름", en: "Draw your group's circle from birthdays · one-line group name", ja: "友だちの誕生日で仲間の円を描く・ひとことの名前", zh: "用朋友们的生日画出我们的圈 · 一句话群名", fr: "Dessinez le cercle du groupe à partir des anniversaires · un nom en une ligne", es: "Dibuja el círculo del grupo con los cumpleaños · un nombre en una línea" },
  mapBridge: { ko: "이번 생의 나는? 나의 지도 보기", en: "And in this life? Open My Map", ja: "今世の私は？私の地図を見る", zh: "这辈子的我呢？查看我的地图", fr: "Et dans cette vie ? Voir Ma carte", es: "¿Y en esta vida? Ver Mi mapa" },
  compare: { ko: "취향으로 나라 찾기", en: "Find a country by taste", ja: "好みで国を探す", zh: "按喜好找国家", fr: "Trouver un pays par goût", es: "Buscar un país por gusto" },
  lookup: { ko: "나라 찾기", en: "Look up a country", ja: "国を探す", zh: "查找国家", fr: "Chercher un pays", es: "Buscar un país" },
  home: { ko: "지금 사는 곳", en: "Where you live now", ja: "いま住んでいる国", zh: "你现在住的地方", fr: "Où vous vivez", es: "Donde vives ahora" },
  rank: { ko: "순위", en: "Rank", ja: "順位", zh: "排名", fr: "Rang", es: "Puesto" },
  oneIn: { ko: "한 명당", en: "One in", ja: "1人あたり", zh: "每", fr: "Un sur", es: "Uno de cada" },
  vs: { ko: "대비", en: "vs", ja: "対", zh: "对比", fr: "contre", es: "frente a" },
  top: { ko: "상위 10", en: "Top 10", ja: "上位10", zh: "前10", fr: "Top 10", es: "Top 10" },
  share: { ko: "공유", en: "Share", ja: "共有", zh: "分享", fr: "Partager", es: "Compartir" },
  shareDone: { ko: "공유했어요", en: "Shared", ja: "共有しました", zh: "已分享", fr: "Partagé", es: "Compartido" },
  shareFailed: { ko: "공유하지 못했어요. 링크 복사를 다시 시도해 주세요.", en: "Could not share. Please try copying the link.", ja: "共有できませんでした。リンクのコピーをお試しください。", zh: "分享失败，请尝试复制链接。", fr: "Le partage a échoué. Essayez de copier le lien.", es: "No se pudo compartir. Intenta copiar el enlace." },
  copied: { ko: "복사됨", en: "Copied", ja: "コピーしました", zh: "已复制", fr: "Copié", es: "Copiado" },
  copyLink: { ko: "링크 복사", en: "Copy link", ja: "リンクをコピー", zh: "复制链接", fr: "Copier le lien", es: "Copiar enlace" },
  copyText: { ko: "결과 복사", en: "Copy result", ja: "結果をコピー", zh: "复制结果", fr: "Copier le résultat", es: "Copiar resultado" },
  history: { ko: "환생 기록", en: "Reincarnation history", ja: "転生の記録", zh: "投胎记录", fr: "Historique", es: "Historial" },
  historyEmpty: { ko: "아직 기록이 없습니다. 환생하면 여기에 남습니다.", en: "No history yet. Draws are saved here.", ja: "まだ記録がありません。転生するとここに残ります。", zh: "还没有记录。抽取后会留在这里。", fr: "Pas encore d’historique. Les tirages s’y enregistrent.", es: "Aún no hay historial. Los sorteos se guardan aquí." },
  clearHistory: { ko: "기록 지우기", en: "Clear history", ja: "記録を消す", zh: "清除记录", fr: "Effacer l’historique", es: "Borrar historial" },
  restore: { ko: "이 기록 보기", en: "Show this draw", ja: "この記録を見る", zh: "查看这次抽取", fr: "Voir ce tirage", es: "Ver este sorteo" },
  lives: { ko: "이번 환생", en: "This draw", ja: "今回の転生", zh: "这次投胎", fr: "Ce tirage", es: "Este sorteo" },
  pinNote: { ko: "지구본 핀은 수도가 아니라 나라의 지리 중심입니다.", en: "Globe pins sit on the country’s geographic center, not the capital.", ja: "地球儀のピンは首都ではなく、国の地理的中心です。", zh: "地球仪图钉在国家地理中心，不是首都。", fr: "L’épingle est au centre géographique du pays, pas à la capitale.", es: "El pin está en el centro geográfico del país, no en la capital." },
  region: { ko: "대륙", en: "Region", ja: "大陸", zh: "大洲", fr: "Région", es: "Región" },
  allRegions: { ko: "전 세계", en: "World", ja: "世界", zh: "全世界", fr: "Monde", es: "Mundo" },
  asia: { ko: "아시아", en: "Asia", ja: "アジア", zh: "亚洲", fr: "Asie", es: "Asia" },
  africa: { ko: "아프리카", en: "Africa", ja: "アフリカ", zh: "非洲", fr: "Afrique", es: "África" },
  europe: { ko: "유럽", en: "Europe", ja: "ヨーロッパ", zh: "欧洲", fr: "Europe", es: "Europa" },
  americas: { ko: "아메리카", en: "Americas", ja: "アメリカ", zh: "美洲", fr: "Amériques", es: "Américas" },
  oceania: { ko: "오세아니아", en: "Oceania", ja: "オセアニア", zh: "大洋洲", fr: "Océanie", es: "Oceanía" },
  summoning: { ko: "영혼이 내려앉는 중…", en: "Your soul is descending…", ja: "魂が降りていきます…", zh: "灵魂正在降落…", fr: "Votre âme descend…", es: "Tu alma está descendiendo…" },
  jar: { ko: "환생한 삶들", en: "Your lives", ja: "転生した人生", zh: "投胎的人生", fr: "Vos vies", es: "Tus vidas" },
  shake: { ko: "흔들기", en: "Shake", ja: "揺らす", zh: "摇一摇", fr: "Secouer", es: "Agitar" },
  jarNote: { ko: "공 하나가 삶 하나입니다. 끌어서 던지거나 눌러서 지구본으로 볼 수 있어요. 물리는 결과를 바꾸지 않습니다 — 나라는 떨어지기 전에 이미 뽑혀 있습니다.", en: "Each ball is one life. Drag to throw, tap to see it on the globe. The physics does not change the result — the country is drawn before it falls.", ja: "ボール1つが人生1つです。ドラッグで投げ、タップで地球儀に表示。物理は結果を変えません — 国は落ちる前に抽選済みです。", zh: "一个球就是一次人生。拖动可以扔，点一下在地球仪上看。物理不改变结果——国家在落下前已抽定。", fr: "Chaque bille est une vie. Glissez pour lancer, touchez pour la voir sur le globe. La physique ne change pas le résultat : le pays est tiré avant la chute.", es: "Cada bola es una vida. Arrastra para lanzar, toca para verla en el globo. La física no cambia el resultado: el país se sortea antes de caer." },
  dustBirths: { ko: "초록 점 하나 ≈ 한 해 출생 {n}명. 반짝이는 금빛은 실제 출생 속도(초당 약 {r}명)로 출생 비중에 따라 켜집니다.", en: "Each green dot ≈ {n} births a year. Gold sparks light up at the real birth rate (about {r} per second), placed by birth share.", ja: "緑の点1つ ≈ 年間出生{n}人。金色のきらめきは実際の出生速度（毎秒約{r}人）で出生比重に沿って灯ります。", zh: "每个绿点 ≈ 每年 {n} 名新生儿。金色闪光按真实出生速度（每秒约 {r} 人）、按出生比重亮起。", fr: "Chaque point vert ≈ {n} naissances par an. Les étincelles dorées s’allument au rythme réel des naissances (environ {r} par seconde), selon la part des naissances.", es: "Cada punto verde ≈ {n} nacimientos al año. Las chispas doradas se encienden al ritmo real de nacimientos (unos {r} por segundo), según la proporción de nacimientos." },
  dustPopulation: { ko: "하늘색 점 하나 ≈ 지금 사는 사람 {n}명.", en: "Each blue dot ≈ {n} people alive today.", ja: "水色の点1つ ≈ いま生きている人{n}人。", zh: "每个蓝点 ≈ 现在活着的 {n} 人。", fr: "Chaque point bleu ≈ {n} personnes vivantes.", es: "Cada punto azul ≈ {n} personas vivas hoy." },
  ticker: { ko: "이 페이지를 연 뒤 세계에서 태어난 아기 ≈ {n}명", en: "Babies born worldwide since you opened this page ≈ {n}", ja: "このページを開いてから世界で生まれた赤ちゃん ≈ {n}人", zh: "打开本页后全球出生的婴儿 ≈ {n} 名", fr: "Bébés nés dans le monde depuis l’ouverture de cette page ≈ {n}", es: "Bebés nacidos en el mundo desde que abriste esta página ≈ {n}" },
  bornIn: { ko: "태어난 해", en: "Birth year", ja: "生まれた年", zh: "出生年份", fr: "Année de naissance", es: "Año de nacimiento" },
  bornInYear: { ko: "{y}년 출생 기준", en: "If born in {y}", ja: "{y}年生まれ基準", zh: "按{y}年出生", fr: "Si né en {y}", es: "Si naciera en {y}" },
  birthsInYear: { ko: "{y}년 신생아", en: "Births in {y}", ja: "{y}年の新生児", zh: "{y}年新生儿", fr: "Naissances en {y}", es: "Nacimientos en {y}" },
  yearNow: { ko: "지금", en: "now", ja: "現在", zh: "现在", fr: "aujourd’hui", es: "hoy" },
  yearProjected: { ko: "추계", en: "projected", ja: "推計", zh: "预测", fr: "projection", es: "proyección" },
  yearNote: { ko: "{y}년에 태어난 아기 수로 뽑습니다. 지구본의 점과 아래 삶의 통계는 지금 기준입니다.", en: "The draw uses births in {y}. The globe dots and the life statistics below are today’s.", ja: "{y}年に生まれた赤ちゃんの数で抽選します。地球儀の点と下の人生の統計は現在の値です。", zh: "按{y}年出生的婴儿数抽签。地球仪上的点和下方的人生统计是现在的数据。", fr: "Le tirage utilise les naissances de {y}. Les points du globe et les statistiques de vie ci-dessous sont ceux d’aujourd’hui.", es: "El sorteo usa los nacimientos de {y}. Los puntos del globo y las estadísticas de vida de abajo son de hoy." },
  yearProjectionNote: { ko: "2050년은 UN 중위 추계입니다.", en: "2050 is a UN medium-variant projection.", ja: "2050年は国連の中位推計です。", zh: "2050年为联合国中方案预测。", fr: "2050 est une projection (variante moyenne de l’ONU).", es: "2050 es una proyección (variante media de la ONU)." },
  filterNote: { ko: "대륙 필터는 목록과 검색만 바꿉니다. 환생 추첨은 전 세계 출생·인구 비중 그대로입니다.", en: "The region filter changes the list and search only. The draw still uses worldwide birth and population weights.", ja: "大陸フィルターは一覧と検索だけを変えます。転生の抽選は世界の出生・人口比重のままです。", zh: "大洲筛选只改列表和搜索。投胎抽签仍按全世界出生与人口比重。", fr: "Le filtre régional ne change que la liste et la recherche. Le tirage garde les poids mondiaux.", es: "El filtro regional solo cambia la lista y la búsqueda. El sorteo sigue usando pesos mundiales." },
};

function formatInt(n: number, locale: Locale): string {
  if (!Number.isFinite(n)) return "—";
  return new Intl.NumberFormat(locale === "zh" ? "zh-CN" : locale).format(n);
}

function formatPct(share: number, locale: Locale): string {
  const pct = share * 100;
  const digits = pct >= 10 ? 1 : pct >= 1 ? 2 : 3;
  return `${new Intl.NumberFormat(locale === "zh" ? "zh-CN" : locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(pct)}%`;
}

function formatX(n: number, locale: Locale): string {
  return `${new Intl.NumberFormat(locale === "zh" ? "zh-CN" : locale, {
    maximumFractionDigits: n >= 10 ? 0 : 1,
  }).format(n)}×`;
}

const REVEAL_MS = 1800;

const CONTINENT_COLOR: Record<Continent, string> = {
  asia: "#fca5a5",
  africa: "#fcd34d",
  europe: "#93c5fd",
  americas: "#86efac",
  oceania: "#c4b5fd",
};

function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}

function BirthTicker({ locale }: { locale: Locale }) {
  const [born, setBorn] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const rate = birthsPerSecond();
    const id = window.setInterval(() => setBorn(Math.floor(((performance.now() - start) / 1000) * rate)), 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <p className="text-xs font-semibold text-slate-600" aria-live="off">
      {fill(COPY.ticker[locale], { n: formatInt(born, locale) })}
    </p>
  );
}

function nameOf(row: Country, locale: Locale): string {
  return displayCountryName(row.iso2, locale, row.name);
}

function readQuery(): { mode: WeightMode; iso2: string[]; continent: Continent | "all"; year: BirthYear } {
  if (typeof window === "undefined") return { mode: "births", iso2: [], continent: "all", year: CURRENT_BIRTH_YEAR };
  const params = new URLSearchParams(window.location.search);
  const mode = params.get("mode") === "population" ? "population" : "births";
  return {
    mode,
    iso2: parseShareIso2(params.get("c")),
    continent: parseContinent(params.get("region")),
    year: parseBirthYear(params.get("y")),
  };
}

function birthsLabel(locale: Locale, year: BirthYear): string {
  return year === CURRENT_BIRTH_YEAR ? COPY.births[locale] : fill(COPY.birthsInYear[locale], { y: String(year) });
}

function birthChanceLabel(locale: Locale, year: BirthYear): string {
  return year === CURRENT_BIRTH_YEAR ? COPY.birthChance[locale] : fill(COPY.bornInYear[locale], { y: String(year) });
}

function shareMessage(locale: Locale, mode: WeightMode, rows: Country[], year: BirthYear): string {
  const names = rows.map((row) => displayCountryName(row.iso2, locale, row.name)).join(", ");
  const weight = mode === "population" ? COPY.population[locale] : birthsLabel(locale, year);
  return `${weight} · ${names}`;
}

function newHistoryId() {
  return `h-${Math.random().toString(36).slice(2, 10)}`;
}

export default function ReincarnationCountry({ locale }: Props) {
  const [mode, setMode] = useState<WeightMode>("births");
  const [year, setYear] = useState<BirthYear>(CURRENT_BIRTH_YEAR);
  const [draws, setDraws] = useState(1);
  const [yaw, setYaw] = useState(20);
  const [results, setResults] = useState<Country[]>([]);
  const [focus, setFocus] = useState<Country | null>(null);
  const [homeIso2, setHomeIso2] = useState(defaultHomeIso2(locale));
  const [query, setQuery] = useState("");
  const [shareFailed, setShareFailed] = useState(false);
  const [shared, setShared] = useState<"link" | "text" | "share" | null>(null);
  const [ready, setReady] = useState(false);
  const [history, setHistory] = useState<ReincarnationHistoryEntry[]>([]);
  const [continent, setContinent] = useState<Continent | "all">("all");
  const [drawKey, setDrawKey] = useState(0);
  const [jarKey, setJarKey] = useState(0);
  const [revealed, setRevealed] = useState(true);
  const [sameSecond, setSameSecond] = useState<Country[]>([]);
  const revealTimer = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  const home = byIso2(homeIso2) ?? byIso2("KR")!;
  const latest = results[results.length - 1] ?? focus;
  const counts = useMemo(() => tallyIso3(results), [results]);
  const hitIso3 = useMemo(() => results.map((row) => row.iso3), [results]);
  // Population has no birth year; only the births weight follows the picked year.
  const drawYear: BirthYear = mode === "births" ? year : CURRENT_BIRTH_YEAR;
  const top = useMemo(
    () => ranked(mode, drawYear).filter((row) => matchesContinent(row, continent)).slice(0, 10),
    [mode, drawYear, continent],
  );
  const options = useMemo(
    () =>
      REINCARNATION_COUNTRIES.filter((row) => matchesContinent(row, continent))
        .map((row) => ({
          iso2: row.iso2,
          label: nameOf(row, locale),
        }))
        .sort((a, b) => countryNameRank(a.iso2, locale) - countryNameRank(b.iso2, locale)),
    [locale, continent],
  );

  useEffect(() => {
    const incoming = readQuery();
    setMode(incoming.mode);
    setYear(incoming.year);
    setContinent(incoming.continent);
    const sharedRows = countriesFromIso2(incoming.iso2);
    if (sharedRows.length) {
      setResults(sharedRows);
      setFocus(sharedRows[sharedRows.length - 1] ?? null);
      setDraws(sharedRows.length);
      setJarKey((key) => key + 1);
      setSameSecond(sameSecondBirths());
    }
    try {
      setHistory(parseHistory(window.localStorage.getItem(REINCARNATION_HISTORY_KEY)));
    } catch {
      setHistory([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (mode !== "births") params.set("mode", mode);
    if (drawYear !== CURRENT_BIRTH_YEAR) params.set("y", String(drawYear));
    if (continent !== "all") params.set("region", continent);
    const codes = formatShareIso2((results.length ? results : latest ? [latest] : []).map((row) => row.iso2));
    if (codes) params.set("c", codes);
    const next = `${window.location.pathname}${params.toString() ? `?${params}` : ""}`;
    window.history.replaceState(null, "", next);
  }, [ready, mode, drawYear, continent, results, latest?.iso2]);

  useEffect(() => () => {
    if (revealTimer.current) window.clearTimeout(revealTimer.current);
  }, []);

  function roll() {
    const isReroll = results.length > 0;
    const next = pickMany(mode, draws, Math.random, drawYear);
    setResults(next);
    setSameSecond(sameSecondBirths());
    setFocus(next[next.length - 1] ?? null);
    persistHistory(next, mode, drawYear);
    setDrawKey((key) => key + 1);
    // 2026-10-16: Privacy-safe funnel metrics (2026-10-14-reincarnation-growth-study.md §8 P0).
    // Never send drawn countries or user inputs to GA4.
    if (!isReroll) {
      gaEvent("test_started", { test_id: "reincarnation-country", mode, draws: String(draws) });
    }
    gaEvent("test_completed", {
      test_id: "reincarnation-country",
      mode,
      draws: String(draws),
      roll_type: isReroll ? "reroll" : "first",
    });
    if (revealTimer.current) window.clearTimeout(revealTimer.current);
    if (reducedMotion) {
      setRevealed(true);
      setJarKey((key) => key + 1);
      return;
    }
    // 영혼이 나라에 내려앉는 순간에 이름을 밝힌다. 추첨은 이미 끝났다.
    setRevealed(false);
    revealTimer.current = window.setTimeout(() => {
      setRevealed(true);
      setJarKey((key) => key + 1);
    }, REVEAL_MS);
  }

  function lookUp(value: string) {
    setQuery(value);
    const match = options.find((item) => item.label === value || item.iso2 === value.toUpperCase());
    const row = match ? byIso2(match.iso2) : undefined;
    if (row) setFocus(row);
  }

  function persistHistory(next: Country[], nextMode: WeightMode, nextYear: BirthYear) {
    const entry: ReincarnationHistoryEntry = {
      id: newHistoryId(),
      at: new Date().toISOString(),
      mode: nextMode,
      iso2: next.map((row) => row.iso2),
      ...(nextYear !== CURRENT_BIRTH_YEAR ? { year: nextYear } : {}),
    };
    setHistory((prev) => {
      const merged = appendHistory(prev, entry);
      try {
        window.localStorage.setItem(REINCARNATION_HISTORY_KEY, JSON.stringify(merged));
      } catch {
        /* private mode */
      }
      return merged;
    });
  }

  function restoreHistory(entry: ReincarnationHistoryEntry) {
    const rows = countriesFromIso2(entry.iso2);
    if (!rows.length) return;
    setMode(entry.mode);
    setYear(entry.year ?? CURRENT_BIRTH_YEAR);
    setDraws(rows.length);
    setResults(rows);
    setFocus(rows[rows.length - 1] ?? null);
    setRevealed(true);
    setJarKey((key) => key + 1);
    setSameSecond(sameSecondBirths());
  }

  function clearHistory() {
    setHistory([]);
    try {
      window.localStorage.removeItem(REINCARNATION_HISTORY_KEY);
    } catch {
      /* private mode */
    }
  }

  function flashShared(kind: "link" | "text" | "share") {
    setShared(kind);
    window.setTimeout(() => setShared(null), 1600);
  }

  async function shareNative() {
    if (!latest || typeof window === "undefined") return;
    gaEvent("share_click", { test_id: "reincarnation-country", share_surface: "native", mode });
    const rows = results.length ? results : [latest];
    const url = window.location.href;
    const title = nameOf(latest, locale);
    const text = shareMessage(locale, mode, rows, drawYear);
    setShareFailed(false);
    const outcome = await deliverReincarnationShare({ title, text, url }, {
      share: navigator.share ? (data) => navigator.share(data) : undefined,
      copy: (value) => navigator.clipboard.writeText(value),
    });
    if (outcome === "cancelled") return;
    if (outcome === "failed") { setShareFailed(true); return; }
    gaEvent("share_completed", { test_id: "reincarnation-country", share_surface: "native", share_outcome: outcome });
    flashShared(outcome === "shared" ? "share" : "link");
  }

  async function copyLink() {
    if (typeof window === "undefined") return;
    gaEvent("share_click", { test_id: "reincarnation-country", share_surface: "link", mode });
    setShareFailed(false);
    try { await navigator.clipboard.writeText(window.location.href); }
    catch { setShareFailed(true); return; }
    gaEvent("share_completed", { test_id: "reincarnation-country", share_surface: "link", share_outcome: "copied" });
    flashShared("link");
  }

  async function copyText() {
    if (!latest) return;
    gaEvent("share_click", { test_id: "reincarnation-country", share_surface: "text", mode });
    const rows = results.length ? results : [latest];
    setShareFailed(false);
    try { await navigator.clipboard.writeText(`${shareMessage(locale, mode, rows, drawYear)}\n${window.location.href}`); }
    catch { setShareFailed(true); return; }
    gaEvent("share_completed", { test_id: "reincarnation-country", share_surface: "text", share_outcome: "copied" });
    flashShared("text");
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-border bg-card p-4 text-sm text-slate-600">
        <label className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-slate-800">{COPY.home[locale]}</span>
          <select
            value={home.iso2}
            onChange={(e) => setHomeIso2(e.target.value)}
            className="rounded-md border border-border px-2 py-1"
          >
            {options.map((item) => (
              <option key={item.iso2} value={item.iso2}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <p className="mt-2">
          {nameOf(home, locale)} · {birthChanceLabel(locale, year)} {formatPct(countryShare(home, "births", year), locale)} (
          {COPY.oneIn[locale]} {formatInt(oneIn(countryShare(home, "births", year)), locale)}) · {COPY.rank[locale]}{" "}
          {countryRank(home, "births", year)}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-full border border-border bg-card p-1 text-sm font-semibold">
          {(["births", "population"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key)}
              className={`rounded-full px-3 py-1.5 ${mode === key ? "bg-slate-900 text-white" : "text-slate-600"}`}
            >
              {COPY[key][locale]}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          {COPY.times[locale]}
          <input
            type="number"
            min={1}
            max={20}
            value={draws}
            onChange={(e) => setDraws(Number(e.target.value) || 1)}
            className="w-16 rounded-md border border-border px-2 py-1"
          />
        </label>
        <button
          type="button"
          onClick={roll}
          disabled={!revealed}
          className="rounded-full bg-gradient-to-r from-violet-600 to-emerald-600 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-violet-500/20 hover:from-violet-700 hover:to-emerald-700 disabled:opacity-60"
        >
          {results.length ? COPY.again[locale] : COPY.roll[locale]}
        </button>
        <button
          type="button"
          onClick={() => setYaw((value) => (value + 30) % 360)}
          className="rounded-full border border-border px-3 py-2 text-sm text-slate-600"
        >
          {COPY.spin[locale]}
        </button>
      </div>

      {mode === "births" && (
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">{COPY.bornIn[locale]}</p>
          <div className="flex flex-wrap gap-2">
            {BIRTH_YEARS.map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={year === key}
                onClick={() => setYear(key)}
                className={`min-h-11 rounded-full px-3 py-1.5 text-sm font-semibold sm:min-h-0 ${
                  year === key ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground"
                }`}
              >
                {key}
                {key === CURRENT_BIRTH_YEAR ? ` · ${COPY.yearNow[locale]}` : key > CURRENT_BIRTH_YEAR ? ` · ${COPY.yearProjected[locale]}` : ""}
              </button>
            ))}
          </div>
          {year !== CURRENT_BIRTH_YEAR && (
            <p className="mt-2 text-xs text-muted-foreground">
              {fill(COPY.yearNote[locale], { y: String(year) })}
              {year > CURRENT_BIRTH_YEAR ? ` ${COPY.yearProjectionNote[locale]}` : ""}
            </p>
          )}
        </div>
      )}

      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-600">{COPY.region[locale]}</p>
        <div className="flex flex-wrap gap-2">
          {(["all", ...CONTINENTS] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setContinent(key)}
              className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
                continent === key ? "bg-slate-900 text-white" : "border border-border text-slate-600"
              }`}
            >
              {key === "all" ? COPY.allRegions[locale] : COPY[key][locale]}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">{COPY.filterNote[locale]}</p>
      </div>

      <label className="block text-sm text-slate-600">
        {COPY.lookup[locale]}
        <input
          list="reincarnation-countries"
          value={query}
          onChange={(e) => lookUp(e.target.value)}
          className="mt-1 w-full rounded-md border border-border px-3 py-2"
        />
        <datalist id="reincarnation-countries">
          {options.map((item) => (
            <option key={item.iso2} value={item.label} />
          ))}
        </datalist>
      </label>

      <ReincarnationGlobe
        focusIso3={latest?.iso3}
        focusLabel={latest && revealed ? nameOf(latest, locale) : undefined}
        homeIso3={home.iso3}
        hitIso3={revealed ? hitIso3 : []}
        yaw={yaw}
        mode={mode}
        drawIso3={hitIso3}
        drawKey={drawKey}
        onSelect={(iso2) => {
          const row = byIso2(iso2);
          if (!row) return;
          setFocus(row);
        }}
      />
      <div className="space-y-1">
        <BirthTicker locale={locale} />
        <p className="text-xs text-muted-foreground">
          {fill(mode === "births" ? COPY.dustBirths[locale] : COPY.dustPopulation[locale], {
            n: formatInt(Math.round(dotValue(mode)), locale),
            r: new Intl.NumberFormat(locale === "zh" ? "zh-CN" : locale, { maximumFractionDigits: 1 }).format(birthsPerSecond()),
          })}{" "}
          {COPY.pinNote[locale]}
        </p>
      </div>

      {!revealed ? (
        <div className="rounded-2xl border border-violet-200 bg-card p-5" aria-live="polite">
          <p className="animate-pulse text-2xl font-black tracking-tight text-violet-700">{COPY.summoning[locale]}</p>
        </div>
      ) : latest ? (
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <CountryFlag iso2={latest.iso2} className="h-9 sm:h-11" />
            <p className="min-w-0 text-3xl font-black leading-tight tracking-tight text-balance text-foreground">{nameOf(latest, locale)}</p>
          </div>
          <dl className="mt-3 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
            <div>
              <dt className="text-slate-600">{birthChanceLabel(locale, year)}</dt>
              <dd className="font-semibold">
                {formatPct(countryShare(latest, "births", year), locale)} · {COPY.oneIn[locale]}{" "}
                {formatInt(oneIn(countryShare(latest, "births", year)), locale)} · {COPY.rank[locale]}{" "}
                {countryRank(latest, "births", year)}
              </dd>
            </div>
            <div>
              <dt className="text-slate-600">{COPY.popChance[locale]}</dt>
              <dd className="font-semibold">
                {formatPct(countryShare(latest, "population"), locale)} · {COPY.oneIn[locale]}{" "}
                {formatInt(oneIn(countryShare(latest, "population")), locale)} · {COPY.rank[locale]}{" "}
                {countryRank(latest, "population")}
              </dd>
            </div>
            <div>
              <dt className="text-slate-600">{COPY.population[locale]}</dt>
              <dd>{formatInt(latest.population, locale)}</dd>
            </div>
            <div>
              <dt className="text-slate-600">{birthsLabel(locale, year)}</dt>
              <dd>{formatInt(birthsIn(latest, year), locale)}</dd>
            </div>
          </dl>
          {latest.iso3 !== home.iso3 && (
            <p className="mt-3 text-sm text-slate-600">
              {COPY.vs[locale]} {nameOf(home, locale)}: {birthsLabel(locale, year)}{" "}
              {formatX(vsHome(latest, home, "births", year), locale)} · {COPY.population[locale]}{" "}
              {formatX(vsHome(latest, home, "population"), locale)}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void shareNative()}
              className="rounded-full border border-border px-3 py-1.5 text-sm font-semibold text-slate-700"
            >
              {shared === "share" ? COPY.shareDone[locale] : COPY.share[locale]}
            </button>
            <button
              type="button"
              onClick={() => void copyLink()}
              className="rounded-full border border-border px-3 py-1.5 text-sm font-semibold text-slate-700"
            >
              {shared === "link" ? COPY.copied[locale] : COPY.copyLink[locale]}
            </button>
            <button
              type="button"
              onClick={() => void copyText()}
              className="rounded-full border border-border px-3 py-1.5 text-sm font-semibold text-slate-700"
            >
              {shared === "text" ? COPY.copied[locale] : COPY.copyText[locale]}
            </button>
          </div>
          <p role="status" aria-live="polite" className="mt-2 text-sm text-muted-foreground">{shareFailed ? COPY.shareFailed[locale] : shared ? (shared === "share" ? COPY.shareDone[locale] : COPY.copied[locale]) : ""}</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <a
              href={`/${locale}/circle/`}
              onClick={() => gaEvent("reincarnation_bridge_click", { target: "circle", locale })}
              className="flex min-h-11 flex-col justify-center rounded-xl border border-border bg-card px-4 py-3 hover:border-primary"
            >
              <span className="text-sm font-bold text-foreground">🫂 {COPY.circleBridge[locale]}</span>
              <span className="text-xs text-muted-foreground">{COPY.circleBridgeSub[locale]}</span>
            </a>
            <a
              href={`/${locale}/ontology/`}
              onClick={() => gaEvent("reincarnation_bridge_click", { target: "ontology", locale })}
              className="flex min-h-11 items-center rounded-xl border border-border bg-card px-4 py-3 text-sm font-bold text-foreground hover:border-primary"
            >
              🧭 {COPY.mapBridge[locale]} →
            </a>
          </div>
          {results.length > 0 && !reducedMotion && (
            <div className="mt-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-600">{COPY.jar[locale]}</p>
              <PhysicsJar
                items={results.map((row, index) => ({
                  id: row.iso2,
                  text: row.iso2,
                  sub: String(index + 1),
                  color: row.continent ? CONTINENT_COLOR[row.continent] : "#e2e8f0",
                }))}
                dropKey={jarKey}
                onSelect={(iso2) => {
                  const row = byIso2(iso2);
                  if (row) setFocus(row);
                }}
                shakeLabel={COPY.shake[locale]}
                ariaLabel={`${COPY.jar[locale]}: ${results.map((row) => nameOf(row, locale)).join(", ")}`}
              />
              <p className="mt-2 text-xs text-muted-foreground">{COPY.jarNote[locale]}</p>
            </div>
          )}
          {results.length > 0 && (
            <ol className="mt-4 grid gap-1 text-sm text-slate-700 sm:grid-cols-2" aria-label={COPY.lives[locale]}>
              {results.map((country, index) => (
                <li key={`${country.iso3}-${index}`}>
                  <button
                    type="button"
                    className="inline-flex min-h-11 items-center gap-2 underline-offset-2 hover:underline sm:min-h-0"
                    onClick={() => setFocus(country)}
                  >
                    <span className="w-5 text-right tabular-nums text-muted-foreground">{index + 1}</span>
                    <CountryFlag iso2={country.iso2} className="h-3.5" />
                    {nameOf(country, locale)}
                  </button>
                </li>
              ))}
            </ol>
          )}
          {results.length > 1 && (
            <p className="mt-2 text-xs text-muted-foreground">
              {counts
                .map((row) => {
                  const country = REINCARNATION_COUNTRIES.find((item) => item.iso3 === row.iso3);
                  return country ? `${nameOf(country, locale)}${row.count > 1 ? ` ×${row.count}` : ""}` : null;
                })
                .filter(Boolean)
                .join(" · ")}
            </p>
          )}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">{COPY.empty[locale]}</p>
      )}

      {revealed && latest && (
        <ReincarnationLife
          locale={locale}
          country={focus ?? latest}
          home={home}
          sameSecond={results.length ? sameSecond : []}
          onSelect={(row) => setFocus(row)}
        />
      )}

      <section>
        <h2 className="text-sm font-bold uppercase tracking-wide text-slate-600">{COPY.top[locale]} · {mode === "births" ? birthsLabel(locale, year) : COPY.population[locale]}</h2>
        <ol className="mt-2 divide-y divide-slate-100 rounded-2xl border border-border bg-card">
          {top.map((row, i) => (
            <li key={row.iso3}>
              <button
                type="button"
                onClick={() => {
                  setFocus(row);
                }}
                className="flex min-h-11 w-full items-center justify-between gap-2 px-4 py-2 text-left text-sm hover:bg-surface-subtle"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="w-5 text-right tabular-nums text-muted-foreground">{i + 1}</span>
                  <CountryFlag iso2={row.iso2} className="h-3.5" />
                  <span className="truncate">{nameOf(row, locale)}</span>
                </span>
                <span className="shrink-0 tabular-nums text-muted-foreground">{formatPct(countryShare(row, mode, drawYear), locale)}</span>
              </button>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold uppercase tracking-wide text-slate-600">{COPY.history[locale]}</h2>
          {history.length > 0 && (
            <button type="button" onClick={clearHistory} className="text-xs font-semibold text-muted-foreground hover:underline">
              {COPY.clearHistory[locale]}
            </button>
          )}
        </div>
        {history.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">{COPY.historyEmpty[locale]}</p>
        ) : (
          <ol className="mt-2 divide-y divide-slate-100">
            {history.map((entry) => {
              const rows = countriesFromIso2(entry.iso2);
              const stamp = new Date(entry.at);
              const when = Number.isNaN(stamp.getTime())
                ? entry.at
                : stamp.toLocaleString(locale === "zh" ? "zh-CN" : locale, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
              return (
                <li key={entry.id} className="flex items-center justify-between gap-2 py-2 text-sm">
                  <button type="button" className="min-w-0 flex-1 text-left hover:underline" onClick={() => restoreHistory(entry)}>
                    <span className="block truncate font-semibold text-slate-800">
                      {rows.map((row) => nameOf(row, locale)).join(", ")}
                    </span>
                    <span className="text-xs text-slate-600">
                      {when} · {entry.mode === "births" ? birthsLabel(locale, entry.year ?? CURRENT_BIRTH_YEAR) : COPY.population[locale]} · {rows.length}
                    </span>
                  </button>
                  <span className="shrink-0 text-[11px] font-bold uppercase tracking-wide text-slate-600">{COPY.restore[locale]}</span>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <p className="text-sm">
        <a className="font-semibold text-emerald-700 hover:underline" href={`/${locale}/country/match/`}>
          {COPY.compare[locale]}
        </a>
      </p>
      <p className="text-xs leading-relaxed text-slate-600">
        {COPY.source[locale]}: {REINCARNATION_META.source} ({REINCARNATION_META.asOf})
        {drawYear !== CURRENT_BIRTH_YEAR ? ` · ${BIRTHS_BY_YEAR_SOURCE}` : ""}
      </p>
    </div>
  );
}
