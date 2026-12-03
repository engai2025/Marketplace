import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import Link from "next/link";

export default function NotFound() {
  return (
    <Container className="py-20">
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">404</p>
      <h1 className="mt-3 text-3xl font-medium tracking-tight">That page is not in the shop.</h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-muted">The link may be out of date. The collection is still on the shop page.</p>
      <Link href="/shop" className={`${buttonClass()} mt-6`}>
        Back to the shop
      </Link>
    </Container>
  );
}
