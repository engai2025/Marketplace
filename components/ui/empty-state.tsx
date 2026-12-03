import { buttonClass } from "@/components/ui/button";
import Link from "next/link";

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="border border-line bg-mist px-6 py-16 text-center">
      <h2 className="text-xl font-medium tracking-tight text-ink">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">{body}</p>
      {action ? (
        <Link href={action.href} className={`${buttonClass()} mt-6`}>
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}
