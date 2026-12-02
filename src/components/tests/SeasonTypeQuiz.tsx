// 시즌 유형 테스트 공용 화면 (2026-11-22). 문항·결과는 data/season-quizzes/*.ts.
// 페이지가 해당 언어 몫만 잘라서 props로 넘긴다 — 6개 언어 전체를 번들에 싣지 않기 위해서다.
import { useState } from "react";
import { Questionnaire } from "@/components/ui/questionnaire";
import { gaEvent } from "@/lib/analytics/ga-event";
import { useRecordFinishedTest } from "@/lib/user/use-record-finished-test";
import { majorityType, type QuizLang, type QuizQuestion, type QuizResult, type QuizUi } from "@/data/season-quizzes/types";
import ShareResultButton from "../shared/ShareResultButton";
import { ExpandCard, FlipCard, HoldButton, LikeBurst, ScrambleText } from "../motion/ResultMotion";

const COMMON: Record<QuizLang, { prev: string; mix: string; restart: string; hold: string; flip: string; like: string; liked: string }> = {
  ko: { prev: "이전 질문", mix: "내 답의 구성", restart: "다시 하기", hold: "길게 누르면 처음부터 다시 해요", flip: "눌러서 뒤집기", like: "결과가 마음에 들어요", liked: "마음에 들어요" },
  en: { prev: "Previous question", mix: "Your answers", restart: "Take it again", hold: "Press and hold to start over", flip: "Tap to flip", like: "I like this result", liked: "Liked" },
  ja: { prev: "前の質問", mix: "回答の内訳", restart: "もう一度", hold: "長押しで最初からやり直します", flip: "タップで裏返す", like: "この結果が気に入った", liked: "気に入りました" },
  zh: { prev: "上一题", mix: "你的答案构成", restart: "再测一次", hold: "长按即可重新开始", flip: "点击翻面", like: "喜欢这个结果", liked: "已喜欢" },
  fr: { prev: "Question précédente", mix: "Vos réponses", restart: "Recommencer", hold: "Appuyez longuement pour recommencer", flip: "Touchez pour retourner", like: "J’aime ce résultat", liked: "Aimé" },
  es: { prev: "Pregunta anterior", mix: "Tus respuestas", restart: "Repetir", hold: "Mantén pulsado para empezar de nuevo", flip: "Toca para girar", like: "Me gusta este resultado", liked: "Me gusta" },
};

export interface SeasonTypeQuizProps {
  testId: string;
  locale: string;
  lang: QuizLang;
  types: string[];
  ui: QuizUi;
  questions: QuizQuestion<string>[];
  results: Record<string, QuizResult<string>>;
}

export default function SeasonTypeQuiz({ testId, locale, lang, types, ui, questions, results }: SeasonTypeQuizProps) {
  const c = COMMON[lang];
  const [current, setCurrent] = useState(0);
  const [votes, setVotes] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);
  useRecordFinishedTest({ testId, title: ui.title, finished: Boolean(result) });

  function pick(type: string) {
    if (current === 0 && votes.length === 0) gaEvent("test_started", { test_id: testId });
    // 되돌아가 다시 고르면 그 뒤 응답은 버린다.
    const next = votes.slice(0, current);
    next[current] = type;
    setVotes(next);
    if (current + 1 >= questions.length) {
      const r = majorityType(next);
      setResult(r);
      gaEvent("test_completed", { test_id: testId, result: r });
    }
    setCurrent(current + 1);
  }

  if (!result) {
    const q = questions[current];
    return (
      <Questionnaire<string>
        title={ui.title}
        subtitle={ui.subtitle}
        question={q.text}
        questionLabel={`${current + 1} / ${questions.length}`}
        progress={Math.round((current / questions.length) * 100)}
        options={q.options.map(([label, value]) => ({ label, value }))}
        selectedValue={votes[current]}
        note={ui.note}
        previousLabel={c.prev}
        onPrevious={current > 0 ? () => setCurrent(current - 1) : undefined}
        onSelect={(v) => pick(v)}
      />
    );
  }

  const r = results[result];
  const m = results[r.match];
  const counts = types.map((k) => ({ k, n: votes.filter((v) => v === k).length }));
  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <p className="text-sm text-muted-foreground">{ui.your}</p>
        <h1 className="text-3xl font-black text-foreground">
          <span aria-hidden="true">{r.emoji}</span> <ScrambleText text={r.title} />
        </h1>
        <p className="font-bold text-primary">{r.tagline}</p>
        <p className="text-sm leading-relaxed text-muted-foreground">{r.description}</p>
        <LikeBurst testId={testId} result={result} label={c.like} doneLabel={c.liked} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-4">
          <h2 className="text-sm font-bold text-foreground">{ui.tip}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{r.tip}</p>
        </div>
        {/* 앞면: 잘 맞는 유형 이름. 뒷면: 그 유형의 설명. */}
        <FlipCard
          hint={c.flip}
          front={<>
            <span className="block text-sm font-bold text-foreground">{ui.match}</span>
            <span className="mt-1 block text-sm text-muted-foreground">{m.emoji} {m.title} · {m.tagline}</span>
          </>}
          back={<>
            <span className="block text-sm font-bold text-foreground">{m.emoji} {m.title}</span>
            <span className="mt-1 block text-sm text-muted-foreground">{m.description}</span>
          </>}
        />
      </div>
      <ExpandCard title={c.mix}>
        {counts.map(({ k, n }) => (
          <div key={k} className="flex items-center gap-2 text-xs">
            <span className="w-32 shrink-0 text-foreground">{results[k].emoji} {results[k].title}</span>
            <progress className="h-2 flex-1 accent-primary" value={n} max={questions.length} aria-label={results[k].title} />
            <span className="w-8 text-right text-muted-foreground">{n}/{questions.length}</span>
          </div>
        ))}
      </ExpandCard>
      <HoldButton
        label={c.restart}
        hint={c.hold}
        onConfirm={() => { setVotes([]); setCurrent(0); setResult(null); }}
        className="min-h-11 w-full rounded-lg border border-border bg-card px-4 py-2 text-sm font-bold text-foreground hover:bg-accent"
      />
      <ShareResultButton locale={locale} heading={ui.title} resultTitle={r.title} emoji={r.emoji} description={r.tagline} analyticsId={testId} />
    </div>
  );
}
