import { formatMoney } from "@/lib/money";

export function Price({ price, compareAt, className = "" }: { price: number; compareAt?: number; className?: string }) {
  const onSale = Boolean(compareAt && compareAt > price);
  return (
    <p className={`text-sm tabular-nums ${className}`}>
      <span className={onSale ? "font-medium text-danger" : "text-ink"}>{formatMoney(price)}</span>
      {onSale && compareAt ? (
        <>
          <span className="sr-only">, reduced from </span>
          <s className="ml-2 text-muted">{formatMoney(compareAt)}</s>
        </>
      ) : null}
    </p>
  );
}
