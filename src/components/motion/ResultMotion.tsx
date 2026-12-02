// 결과 화면 모션 부품 5종 (2026-12-02). designbookmark Motion의 동작만 참고해 새로 지었어요(원본 코드 없음).
// CSS 전환은 global.css의 "Result motion" 절에 있고, 감축 선호는 전역 담요 규칙이 꺼요.
// 타이머로 도는 글자 뒤섞임만 CSS가 못 닿아서 useReducedMotion()으로 건너뛰어요.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useMotion";
import { gaEvent } from "@/lib/analytics/ga-event";

/** 글자 뒤섞임: 결과 이름이 뒤섞였다가 왼쪽부터 제자리를 찾아요. 낭독기는 원문 한 줄만 읽어요. */
export function ScrambleText({ text }: { text: string }) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(text);
  useEffect(() => {
    const chars = [...text];
    // 그 글 안의 글자로만 섞어요: 한글·가나·한자·라틴 어느 문자여도 폭이 크게 흔들리지 않아요.
    const pool = chars.filter((ch) => ch.trim());
    if (reduced || pool.length < 2) {
      setShown(text);
      return;
    }
    let tick = 0;
    const total = 14;
    const id = window.setInterval(() => {
      tick += 1;
      const settled = Math.floor((tick / total) * chars.length);
      setShown(chars.map((ch, i) => (i < settled || !ch.trim() ? ch : pool[Math.floor(Math.random() * pool.length)])).join(""));
      if (tick >= total) {
        window.clearInterval(id);
        setShown(text);
      }
    }, 45);
    return () => window.clearInterval(id);
  }, [text, reduced]);
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </>
  );
}

/** 카드 넘기기: 누르면 뒤집혀 뒷면이 보여요. 두 면을 같은 칸에 겹쳐 높이가 흔들리지 않아요. */
export function FlipCard({ front, back, hint }: { front: ReactNode; back: ReactNode; hint: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button type="button" aria-pressed={flipped} onClick={() => setFlipped(!flipped)} data-flipped={flipped} className="motion-flip w-full text-left">
      <span className="motion-flip-inner">
        <span className="motion-flip-face rounded-xl border border-border bg-card p-4" aria-hidden={flipped}>
          {front}
          <span className="mt-2 block text-xs font-semibold text-primary">↻ {hint}</span>
        </span>
        <span className="motion-flip-face motion-flip-back rounded-xl border border-primary bg-card p-4" aria-hidden={!flipped}>
          {back}
        </span>
      </span>
    </button>
  );
}

/** 카드 펼침: 제목을 누르면 내용이 높이 0에서 펼쳐져요. 닫힌 내용은 탭 순서와 낭독에서 빠져요. */
export function ExpandCard({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-border bg-card">
      <h2>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-11 w-full items-center justify-between gap-2 px-4 text-left text-sm font-bold text-foreground">
          {title}
          <span aria-hidden="true" className="motion-chevron" data-open={open}>⌄</span>
        </button>
      </h2>
      <div className="motion-expand" data-open={open}>
        <div>
          <div className="space-y-2 px-4 pb-4">{children}</div>
        </div>
      </div>
    </div>
  );
}

const SPARKS = [0, 1, 2, 3, 4, 5];
/** 좋아요 터짐: 하트가 튀고 점 여섯 개가 퍼져요. 누른 사실만 GA4로 보내고 다른 것은 저장하지 않아요. */
export function LikeBurst({ testId, result, label, doneLabel }: { testId: string; result: string; label: string; doneLabel: string }) {
  const [liked, setLiked] = useState(false);
  const toggle = () => {
    if (!liked) gaEvent("result_like", { test_id: testId, result });
    setLiked(!liked);
  };
  return (
    <button type="button" aria-pressed={liked} onClick={toggle} data-liked={liked} className="motion-like inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-bold text-foreground hover:bg-accent">
      <span className="motion-like-heart" aria-hidden="true">
        {liked ? "♥" : "♡"}
        {liked && SPARKS.map((i) => <span key={i} className="motion-like-spark" />)}
      </span>
      {liked ? doneLabel : label}
    </button>
  );
}

const HOLD_MS = 800;
/**
 * 길게 눌러 확정: 0.8초 누르는 동안 버튼이 차오르고, 다 차면 실행해요. 실수로 결과를 지우지 않게 해요.
 * 키보드(Enter·Space)와 낭독기 클릭은 누르고 있을 수 없어서 바로 실행해요.
 */
export function HoldButton({ label, hint, onConfirm, className = "" }: { label: string; hint: string; onConfirm: () => void; className?: string }) {
  const [holding, setHolding] = useState(false);
  const [nudge, setNudge] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const stop = () => {
    window.clearTimeout(timer.current);
    if (holding) setNudge(true);
    setHolding(false);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <button
      type="button"
      data-holding={holding}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        setHolding(true);
        setNudge(false);
        timer.current = window.setTimeout(() => {
          setHolding(false);
          onConfirm();
        }, HOLD_MS);
      }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={(e) => e.preventDefault()}
      // detail 0 = 포인터가 아닌 클릭(키보드·보조 기술).
      onClick={(e) => { if (e.detail === 0) onConfirm(); }}
      className={"motion-hold " + className}
    >
      <span className="motion-hold-fill" aria-hidden="true" />
      <span className="relative">{label}</span>
      <span className="relative block text-xs font-normal text-muted-foreground" role={nudge ? "status" : undefined}>{hint}</span>
    </button>
  );
}
