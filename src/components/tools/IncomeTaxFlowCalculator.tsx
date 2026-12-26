import { useMemo, useState } from "react";
import type { Locale } from "../../i18n";
import { computeIncomeTaxFlow } from "../../lib/tax/income-tax-flow";

type LStr = Partial<Record<Locale, string>>;
function t(s: LStr, locale: Locale): string {
  return s[locale] ?? s.en ?? s.ko ?? "";
}
function won(n: number, locale: Locale): string {
  const v = new Intl.NumberFormat("ko-KR").format(Math.round(n));
  // 2026-12-26: "원" leaked onto every locale; other locales show the ₩ sign instead.
  return locale === "ko" ? `${v}원` : `₩${v}`;
}

const UI: Record<string, LStr> = {
  income: { ko: "종합소득금액 (1년, 원)", en: "Total income (KRW/yr)", ja: "総所得金額（年額・ウォン）", zh: "综合所得金额（年，韩元）", fr: "Revenu global (KRW/an)", es: "Renta total (KRW/año)" },
  deductions: { ko: "소득공제 (원)", en: "Income deductions (KRW)", ja: "所得控除（ウォン）", zh: "所得扣除（韩元）", fr: "Déductions sur le revenu (KRW)", es: "Deducciones de la renta (KRW)" },
  credits: { ko: "세액공제·감면 (원)", en: "Tax credits (KRW)", ja: "税額控除・減免（ウォン）", zh: "税额抵免与减免（韩元）", fr: "Crédits d’impôt (KRW)", es: "Créditos fiscales (KRW)" },
  prepaid: { ko: "기납부세액 (원천징수·중간예납, 원)", en: "Prepaid tax (withheld, KRW)", ja: "既納付税額（源泉徴収・中間予納、ウォン）", zh: "已缴税额（预扣、预缴，韩元）", fr: "Impôt déjà payé (prélevé à la source, KRW)", es: "Impuesto ya pagado (retenciones, KRW)" },
  base: { ko: "과세표준", en: "Taxable base", ja: "課税標準", zh: "应纳税所得额", fr: "Base imposable", es: "Base imponible" },
  baseHint: { ko: "세금을 매기는 기준. 소득금액 − 소득공제. 공제가 클수록 줄어듭니다.", en: "Income − deductions; the amount tax is applied to.", ja: "所得金額 − 所得控除。税率をかける基準額です。", zh: "所得金额 − 所得扣除，即计税的基数。", fr: "Revenu − déductions : le montant auquel l’impôt s’applique.", es: "Renta − deducciones: la cantidad sobre la que se aplica el impuesto." },
  computed: { ko: "산출세액", en: "Computed tax", ja: "算出税額", zh: "计算税额", fr: "Impôt calculé", es: "Cuota íntegra" },
  computedHint: { ko: "과세표준 × 세율 − 누진공제. 구간별 누진세율을 적용합니다.", en: "Base × rate − progressive deduction (bracket method).", ja: "課税標準 × 税率 − 累進控除（区分別の累進税率）。", zh: "应纳税所得额 × 税率 − 速算扣除数（超额累进）。", fr: "Base × taux − abattement progressif (méthode par tranches).", es: "Base × tipo − deducción progresiva (método por tramos)." },
  determined: { ko: "결정세액", en: "Determined tax", ja: "決定税額", zh: "决定税额", fr: "Impôt définitif", es: "Cuota líquida" },
  determinedHint: { ko: "산출세액 − 세액공제. 최종 확정된 소득세입니다.", en: "Computed tax − credits; the final income tax.", ja: "算出税額 − 税額控除。最終的な所得税です。", zh: "计算税额 − 税额抵免，即最终所得税。", fr: "Impôt calculé − crédits : l’impôt sur le revenu final.", es: "Cuota íntegra − créditos: el impuesto final." },
  local: { ko: "지방소득세 (10%)", en: "Local income tax (10%)", ja: "地方所得税（10%）", zh: "地方所得税（10%）", fr: "Impôt local sur le revenu (10 %)", es: "Impuesto local sobre la renta (10 %)" },
  localHint: { ko: "결정세액의 10%가 지방소득세로 추가됩니다.", en: "10% of determined tax, added on top.", ja: "決定税額の10%が上乗せされます。", zh: "在决定税额基础上加收10%。", fr: "10 % de l’impôt définitif, ajoutés en plus.", es: "Un 10 % de la cuota líquida, que se suma." },
  payable: { ko: "납부할 세액", en: "Tax payable", ja: "納付する税額", zh: "应补缴税额", fr: "Impôt à payer", es: "Impuesto a pagar" },
  refund: { ko: "환급액", en: "Refund", ja: "還付額", zh: "退税额", fr: "Remboursement", es: "Devolución" },
  payableHint: { ko: "결정세액+지방세 − 기납부세액. 음수면 환급받습니다.", en: "Total − prepaid; negative means a refund.", ja: "合計 − 既納付税額。マイナスなら還付です。", zh: "合计 − 已缴税额，负数即为退税。", fr: "Total − impôt déjà payé ; un montant négatif signifie un remboursement.", es: "Total − impuesto ya pagado; si es negativo, te devuelven." },
  rateLabel: { ko: "적용 한계세율", en: "Marginal rate", ja: "適用される限界税率", zh: "适用边际税率", fr: "Taux marginal", es: "Tipo marginal" },
  disclaimer: {
    ko: "교육용 추정치입니다. 세율·공제·구간은 개정될 수 있고 개인 상황(부양가족·각종 공제)에 따라 크게 달라집니다. 실제 신고는 국세청 홈택스와 세무 전문가를 통해 확인하세요. 확인일: 2026-06.",
    en: "Educational estimate. Brackets, deductions and credits change and depend on your situation — verify via Korea's NTS Hometax and a professional. As of 2026-06.",
    ja: "学習用の概算です。税率・控除・区分は改正されることがあり、個人の状況で大きく変わります。韓国国税庁ホームタックスと専門家で確認してください。確認日: 2026-06。",
    zh: "仅为学习用估算。税率、扣除和级距可能修订，且因个人情况差异很大。请通过韩国国税厅 Hometax 及专业人士核实。核对日期：2026-06。",
    fr: "Estimation pédagogique. Barèmes, déductions et crédits évoluent et dépendent de votre situation : vérifiez sur Hometax (administration fiscale coréenne) et auprès d’un professionnel. À jour : 2026-06.",
    es: "Estimación educativa. Tramos, deducciones y créditos cambian y dependen de tu situación: compruébalo en Hometax (Agencia Tributaria de Corea) y con un profesional. Actualizado: 2026-06.",
  },
};

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-foreground">{label}</span>
      <input
        type="text" inputMode="numeric" value={value} placeholder="0"
        onChange={(e) => onChange(e.target.value.replace(/[^0-9]/g, ""))}
        className="w-full rounded-lg border border-border bg-background px-3 py-2 text-right text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
    </label>
  );
}

function Step({ n, label, value, hint, op, emphasize }: { n: number; label: string; value: string; hint: string; op?: string; emphasize?: boolean }) {
  return (
    <li className={`relative rounded-xl border p-4 ${emphasize ? "border-primary bg-primary/10" : "border-border bg-card"}`}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{n}</span>
          <span className={`font-bold ${emphasize ? "text-primary" : "text-foreground"}`}>{label}</span>
        </div>
        <span className={`tabular-nums font-extrabold ${emphasize ? "text-primary" : "text-foreground"}`}>{value}</span>
      </div>
      {op && <p className="mt-1 pl-8 text-xs font-medium text-primary">{op}</p>}
      <p className="mt-1 pl-8 text-xs leading-relaxed text-muted-foreground">{hint}</p>
    </li>
  );
}

export default function IncomeTaxFlowCalculator({ locale }: { locale: Locale }) {
  const [income, setIncome] = useState("");
  const [ded, setDed] = useState("");
  const [cred, setCred] = useState("");
  const [pre, setPre] = useState("");
  const n = (s: string) => Number(s || 0);

  const r = useMemo(
    () => computeIncomeTaxFlow({ income: n(income), deductions: n(ded), credits: n(cred), prepaid: n(pre) }),
    [income, ded, cred, pre],
  );

  return (
    <div className="w-full">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t(UI.income, locale)} value={income} onChange={setIncome} />
        <Field label={t(UI.deductions, locale)} value={ded} onChange={setDed} />
        <Field label={t(UI.credits, locale)} value={cred} onChange={setCred} />
        <Field label={t(UI.prepaid, locale)} value={pre} onChange={setPre} />
      </div>

      <ol className="mt-6 space-y-2">
        <Step n={1} label={t(UI.base, locale)} op={`${t(UI.income, locale).split(/ \(|（/)[0]} − ${t(UI.deductions, locale).split(/ \(|（/)[0]}`} value={won(r.taxableBase, locale)} hint={t(UI.baseHint, locale)} />
        <Step n={2} label={t(UI.computed, locale)} op={`${t(UI.rateLabel, locale)}: ${(r.rate * 100).toFixed(0)}% (− ${won(r.prog, locale)})`} value={won(r.computedTax, locale)} hint={t(UI.computedHint, locale)} />
        <Step n={3} label={t(UI.determined, locale)} value={won(r.determinedTax, locale)} hint={t(UI.determinedHint, locale)} />
        <Step n={4} label={t(UI.local, locale)} value={won(r.localTax, locale)} hint={t(UI.localHint, locale)} />
        <Step
          n={5}
          label={r.isRefund ? t(UI.refund, locale) : t(UI.payable, locale)}
          value={won(Math.abs(r.payable), locale)}
          hint={t(UI.payableHint, locale)}
          emphasize
        />
      </ol>

      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">⚠️ {t(UI.disclaimer, locale)}</p>
    </div>
  );
}
