import React, { useState } from 'react';
import type { Locale } from '../../../i18n';
import { Button } from '../../ui/button';
import { gaEvent } from '../../../lib/analytics/ga-event';
import {
  FUN_COPY,
  MISSING_ELEMENT_CARDS,
  buildSajuRoastPrompt,
  pickFunElements,
  type FunElement,
  type RoastPillar,
} from '../../../lib/saju-element-fun';

interface Props {
  locale: Locale;
  missingElements: readonly string[];
  scarceElements: readonly string[];
  elementCounts: Record<string, number>;
  elementLabels: Record<FunElement, string>;
  pillars: RoastPillar[];
  hourKnown: boolean;
}

async function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.left = '-9999px';
  document.body.appendChild(area);
  area.select();
  document.execCommand('copy');
  area.remove();
}

/** 비어 있는(또는 가장 적은) 오행 재미 카드 + AI 매운맛 프롬프트 복사. 근거는 lib/saju-element-fun.ts 머리말. */
export default function SajuFunCards({ locale, missingElements, scarceElements, elementCounts, elementLabels, pillars, hourKnown }: Props) {
  const copy = FUN_COPY[locale] ?? FUN_COPY.ko;
  const cards = MISSING_ELEMENT_CARDS[locale] ?? MISSING_ELEMENT_CARDS.ko;
  const { elements, scarceOnly } = pickFunElements(missingElements, scarceElements);
  const [copied, setCopied] = useState(false);

  async function copyPrompt() {
    const counts = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0, ...elementCounts } as Record<FunElement, number>;
    const pageUrl = `https://oiyo.net/${locale}/saju/calculator/`;
    const text = buildSajuRoastPrompt({ locale, pillars, hourKnown, elementCounts: counts, elementLabels, pageUrl });
    try {
      await copyText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
      gaEvent('copy_click', { test_id: 'saju', surface: 'ai_roast_prompt' });
    } catch {
      /* ignore */
    }
  }

  return (
    <section className="bg-card rounded-2xl border border-border p-4" aria-labelledby="saju-fun-cards-title">
      <h2 id="saju-fun-cards-title" className="text-sm font-semibold text-foreground">
        {scarceOnly ? copy.titleScarce : copy.title}
      </h2>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{scarceOnly ? copy.introScarce : copy.intro}</p>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {elements.map((el) => {
          const card = cards[el];
          return (
            <article key={el} className="rounded-xl border border-border bg-surface-subtle p-4">
              <p className="text-sm font-bold text-foreground">{elementLabels[el]}</p>
              <p className="text-xs text-muted-foreground">{card.means}</p>
              <p className="mt-3 text-xs font-semibold text-muted-foreground">{copy.traitsLabel}</p>
              <ul className="mt-1 space-y-1 text-sm text-foreground">
                {card.traits.map((tr) => (
                  <li key={tr}>· {tr}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs font-semibold text-muted-foreground">{copy.roastLabel}</p>
              <p className="mt-1 text-sm font-semibold text-primary">“{card.roast}”</p>
              <p className="mt-3 text-xs font-semibold text-muted-foreground">{copy.tipLabel}</p>
              <p className="mt-1 text-sm text-foreground">{card.tip}</p>
            </article>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <Button type="button" variant="outline" className="min-h-11 w-full sm:w-auto" onClick={copyPrompt} aria-label={copy.aiButton}>
          <span aria-hidden="true">{copied ? '✓' : '🌶️'}</span>
          <span>{copied ? copy.aiCopied : copy.aiButton}</span>
        </Button>
        <p className="text-xs leading-relaxed text-muted-foreground">{copy.aiHint}</p>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{copy.disclaimer}</p>
    </section>
  );
}
