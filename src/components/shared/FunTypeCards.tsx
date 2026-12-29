import React, { useState } from 'react';
import type { Locale } from '../../i18n';
import { Button } from '../ui/button';
import { gaEvent } from '../../lib/analytics/ga-event';
import { FUN_TYPE_UI, buildTypeRoastPrompt, type FunTypeCard } from '../../lib/fun-type-cards';

interface Props {
  locale: Locale;
  card: FunTypeCard | null;
  /** 결과 체계 이름(예: 별자리, 띠). 프롬프트에 들어간다. */
  systemName: string;
  resultName: string;
  /** 프롬프트에 넣을 결과 사실(원소, 수호성 등). */
  facts: string[];
  pageUrl: string;
  analyticsId: string;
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

/** 별자리·띠 등 결과 아래 「이럴 때 있죠?」 카드 + AI 매운맛 프롬프트 복사. 문장은 lib/fun-type-cards.ts. */
export default function FunTypeCards({ locale, card, systemName, resultName, facts, pageUrl, analyticsId }: Props) {
  const ui = FUN_TYPE_UI[locale] ?? FUN_TYPE_UI.ko;
  const [copied, setCopied] = useState(false);
  if (!card) return null;

  async function copyPrompt() {
    const text = buildTypeRoastPrompt({ locale, systemName, resultName, facts, pageUrl });
    try {
      await copyText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
      gaEvent('copy_click', { test_id: analyticsId, surface: 'ai_roast_prompt' });
    } catch {
      /* ignore */
    }
  }

  const titleId = `${analyticsId}-fun-cards-title`;
  return (
    <section className="bg-card rounded-2xl border border-border p-4 text-left" aria-labelledby={titleId}>
      <h2 id={titleId} className="text-sm font-semibold text-foreground">
        {ui.title}
      </h2>
      <ul className="mt-2 space-y-1 text-sm text-foreground">
        {card.traits.map((tr) => (
          <li key={tr}>· {tr}</li>
        ))}
      </ul>
      <p className="mt-3 text-xs font-semibold text-muted-foreground">{ui.roastLabel}</p>
      <p className="mt-1 text-sm font-semibold text-primary">“{card.roast}”</p>
      <p className="mt-3 text-xs font-semibold text-muted-foreground">{ui.tipLabel}</p>
      <p className="mt-1 text-sm text-foreground">{card.tip}</p>

      <div className="mt-4 flex flex-col gap-2">
        <Button type="button" variant="outline" className="min-h-11 w-full sm:w-auto" onClick={copyPrompt} aria-label={ui.aiButton}>
          <span aria-hidden="true">{copied ? '✓' : '🌶️'}</span>
          <span>{copied ? ui.aiCopied : ui.aiButton}</span>
        </Button>
        <p className="text-xs leading-relaxed text-muted-foreground">{ui.aiHint}</p>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{ui.disclaimer}</p>
    </section>
  );
}
