import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="page-x relative flex min-h-dvh flex-col justify-center overflow-hidden pt-40 pb-24">
      <p
        aria-hidden
        className="outline-word pointer-events-none absolute -bottom-[0.12em] right-0 select-none font-display text-[clamp(10rem,38vw,34rem)] font-extrabold leading-none tracking-[-0.07em] opacity-50"
      >
        404
      </p>
      <p className="label text-accent-text">Error 404</p>
      <h1 className="headline mt-5 max-w-3xl">This page wandered off the shelf.</h1>
      <p className="mt-6 max-w-xl text-lg text-muted">The link may be old, or the address has a typo.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className={buttonClass("filled")}>
          <ArrowLeft className="size-4" aria-hidden /> Back home
        </Link>
        <Link href="/work/" className={buttonClass("outline")}>
          See the work
        </Link>
      </div>
    </section>
  );
}
