"use client";

import { calculateMayanKin } from "@/lib/ontology/mayan/calculator";
import { useProfilePrefill } from "@/lib/user/useProfilePrefill";
import { BirthDateField } from "@/components/shared/BirthDateField";
import ResultSymbol, { resultSymbolSrc } from "@/components/shared/ResultSymbol";
import ShareResultButton from "@/components/shared/ShareResultButton";
import { mayanSealName, mayanToneName } from "@/lib/symbolic-tradition/symbol-names";

type Lang = "ko" | "en" | "ja" | "zh" | "fr" | "es";
const COPY: Record<
  Lang,
  { birthDate: string; kin: string; tone: string; heading: string; receipt: string; cycle: string }
> = {
  ko: {
    birthDate: "생년월일",
    kin: "킨",
    tone: "은하의 톤",
    heading: "마야 킨 리딩",
    receipt: "계산 근거 보기",
    cycle: "260일 촐킨 주기 (13 × 20)",
  },
  en: {
    birthDate: "Birth date",
    kin: "Kin",
    tone: "Galactic tone",
    heading: "Mayan Kin Reading",
    receipt: "View calculation basis",
    cycle: "260-day Tzolkin cycle (13 × 20)",
  },
  ja: {
    birthDate: "生年月日",
    kin: "KIN",
    tone: "銀河の音",
    heading: "マヤ KIN リーディング",
    receipt: "計算根拠を見る",
    cycle: "260日ツォルキン周期 (13 × 20)",
  },
  zh: {
    birthDate: "出生日期",
    kin: "KIN",
    tone: "银河音调",
    heading: "玛雅 KIN 解读",
    receipt: "查看计算依据",
    cycle: "260天卓尔金周期 (13 × 20)",
  },
  fr: {
    birthDate: "Date de naissance",
    kin: "Kin",
    tone: "Ton galactique",
    heading: "Lecture Kin Maya",
    receipt: "Voir la base du calcul",
    cycle: "Cycle Tzolk'in de 260 jours (13 × 20)",
  },
  es: {
    birthDate: "Fecha de nacimiento",
    kin: "Kin",
    tone: "Tono galáctico",
    heading: "Lectura Kin Maya",
    receipt: "Ver base del cálculo",
    cycle: "Ciclo Tzolk'in de 260 días (13 × 20)",
  },
};

const SEAL_COUNT = 20;
const TONE_COUNT = 13;

function MayanTzolkinGear({ kinNumber, toneNumber }: { kinNumber: number; toneNumber: number }) {
  const cx = 120;
  const cy = 120;
  const outerR = 94;
  const innerR = 58;
  const activeSeal = kinNumber > 0 ? (kinNumber - 1) % SEAL_COUNT : -1;
  const activeTone = toneNumber > 0 ? (toneNumber - 1) % TONE_COUNT : -1;
  const rotOuter = activeSeal >= 0 ? -(activeSeal * (360 / SEAL_COUNT)) : 0;
  const rotInner = activeTone >= 0 ? -(activeTone * (360 / TONE_COUNT)) : 0;

  return (
    <svg
      viewBox="0 0 240 240"
      className="mx-auto h-48 w-48 shrink-0"
      role="img"
      aria-label={`Tzolkin 13×20 gear Kin ${kinNumber}`}
    >
      <g transform={`rotate(${rotOuter} ${cx} ${cy})`}>
        <circle cx={cx} cy={cy} r={outerR} fill="none" stroke="var(--border)" strokeWidth="2" />
        {Array.from({ length: SEAL_COUNT }, (_, i) => {
          const angle = ((-90 + i * (360 / SEAL_COUNT)) * Math.PI) / 180;
          const active = i === activeSeal;
          return (
            <circle
              key={`seal-${i}`}
              cx={cx + outerR * Math.cos(angle)}
              cy={cy + outerR * Math.sin(angle)}
              r={active ? 7 : 3.5}
              fill={active ? "var(--chart-4)" : "var(--muted-foreground)"}
              opacity={active ? 1 : 0.4}
            />
          );
        })}
      </g>
      <g transform={`rotate(${rotInner} ${cx} ${cy})`}>
        <circle
          cx={cx}
          cy={cy}
          r={innerR}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          opacity="0.7"
        />
        {Array.from({ length: TONE_COUNT }, (_, i) => {
          const angle = ((-90 + i * (360 / TONE_COUNT)) * Math.PI) / 180;
          const active = i === activeTone;
          return (
            <circle
              key={`tone-${i}`}
              cx={cx + innerR * Math.cos(angle)}
              cy={cy + innerR * Math.sin(angle)}
              r={active ? 6 : 2.8}
              fill={active ? "var(--primary)" : "var(--muted-foreground)"}
              opacity={active ? 1 : 0.4}
            />
          );
        })}
      </g>
      <line x1={cx} y1="12" x2={cx} y2="34" stroke="var(--foreground)" strokeWidth="2" />
      <text
        x={cx}
        y={cy - 2}
        textAnchor="middle"
        fill="var(--foreground)"
        fontSize="16"
        fontWeight="700"
      >
        {`Kin ${kinNumber}`}
      </text>
      <text x={cx} y={cy + 16} textAnchor="middle" fill="var(--muted-foreground)" fontSize="12">
        {activeSeal >= 0 ? `${toneNumber} × ${activeSeal + 1}` : "Hunab Ku"}
      </text>
    </svg>
  );
}

export default function MayanReading({ locale = "ko" }: { locale?: string }) {
  const lang = (["ko", "en", "ja", "zh", "fr", "es"].includes(locale) ? locale : "en") as Lang;
  const t = COPY[lang];
  const { parsed } = useProfilePrefill();

  if (!parsed) {
    return (
      <section className="rounded-2xl border border-border bg-card p-6">
        <BirthDateField
          id="mayan-birth-date"
          locale={locale}
          label={t.birthDate}
          value=""
          onChange={() => {}}
          className="w-full"
        />
      </section>
    );
  }

  const local = new Date(
    parsed.year,
    parsed.month - 1,
    parsed.day,
    parsed.hour ?? 12,
    parsed.minute ?? 0,
  );
  const result = calculateMayanKin(local);
  if (!result) return null;
  // 계산기의 kinName 은 영어 한 벌뿐이라(ko 도 영어) 여섯 언어 인장·음조 이름으로 짓는다.
  // 윤일(Hunab Ku, kin 0)은 인장·음조가 없어 그 이름을 그대로 쓴다.
  const kinName =
    result.kinNumber > 0
      ? `${mayanSealName(result.seal.id, lang)} · ${mayanToneName(result.tone.number, lang)}`
      : (lang === "ko" ? result.kinName?.ko : result.kinName?.en) ?? "Hunab Ku";

  return (
    <section className="space-y-5 rounded-2xl border border-border bg-card p-6 text-cjk">
      {/* Hero */}
      <div className="flex items-center gap-4">
        <ResultSymbol id="maya-inspired" alt="" className="h-14 w-14 shrink-0" />
        <div className="min-w-0">
          <p className="text-xs font-medium text-primary">{t.heading}</p>
          <p className="text-xl font-semibold tracking-tight text-foreground tabular-nums">
            {t.kin} {result.kinNumber} · {kinName}
          </p>
          <p className="text-xs text-muted-foreground">
            {t.tone} {result.tone.number} · {result.seal.mayanName}
          </p>
        </div>
      </div>

      {/* Visual: 13×20 interlocking Tzolkin gear */}
      <div className="py-2">
        <MayanTzolkinGear kinNumber={result.kinNumber} toneNumber={result.tone.number} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <ShareResultButton
          locale={lang}
          heading={t.heading}
          resultTitle={`${t.kin} ${result.kinNumber} · ${kinName}`}
          description={`${t.tone} ${result.tone.number} · ${result.seal.mayanName}`}
          symbolSrc={resultSymbolSrc("maya-inspired")}
          analyticsId="mayan-reading"
        />
      </div>

      {/* Receipt Layer */}
      <details className="border-t border-border pt-3 text-xs text-muted-foreground">
        <summary className="cursor-pointer font-medium text-foreground">{t.receipt}</summary>
        <dl className="mt-2 space-y-1 font-mono tabular-nums">
          <div>{`KIN: ${result.kinNumber} / 260`}</div>
          <div>{`TONE: ${result.tone.number} / 13`}</div>
          <div>{`SEAL: ${result.seal.id} (${result.seal.mayanName})`}</div>
          <div>{`CYCLE: ${t.cycle}`}</div>
        </dl>
      </details>
    </section>
  );
}
