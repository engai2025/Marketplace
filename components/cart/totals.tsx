import { formatMoney } from "@/lib/money";
import type { Summary } from "@/lib/pricing";

export function Totals({ summary, shippingLabel }: { summary: Summary; shippingLabel: string }) {
  return (
    <dl className="space-y-2 text-sm">
      <div className="flex justify-between gap-4">
        <dt className="text-muted">Subtotal</dt>
        <dd className="tabular-nums">{formatMoney(summary.subtotal)}</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt className="text-muted">Discount{summary.discountCode ? ` (${summary.discountCode})` : ""}</dt>
        <dd className="tabular-nums">{summary.discount > 0 ? `−${formatMoney(summary.discount)}` : formatMoney(0)}</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt className="text-muted">{shippingLabel}</dt>
        <dd className="tabular-nums">{summary.subtotal > 0 && summary.shipping === 0 ? "Complimentary" : formatMoney(summary.shipping)}</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt className="text-muted">Tax</dt>
        <dd>Not calculated in this demo</dd>
      </div>
      <div className="flex justify-between gap-4 border-t border-line pt-3 text-base font-medium text-ink">
        <dt>Total</dt>
        <dd className="tabular-nums">{formatMoney(summary.total)}</dd>
      </div>
    </dl>
  );
}
