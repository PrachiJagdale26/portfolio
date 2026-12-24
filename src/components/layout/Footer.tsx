import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import type { NavItem } from "@/lib/sections";
import { SmartLink } from "@/components/ui/SmartLink";

export function Footer({ nav }: { nav: NavItem[] }) {
  // Build year; the site is rebuilt on every content change, so this stays current.
  const year = new Date().getFullYear();
  const linkClass = "inline-flex min-h-11 items-center text-muted transition-opacity hover:opacity-70";

  return (
    <footer className={`page-x border-t border-line pt-10 ${site.features.faq ? "pb-24" : "pb-10"}`}>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <p className="font-mono text-xs text-muted">
          © {year} {profile.firstName} {profile.lastName}
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 font-mono text-xs uppercase tracking-[0.14em]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-wrap items-center gap-x-6 font-mono text-xs uppercase tracking-[0.14em]">
          {profile.socials.map((s) => (
            <SmartLink key={s.label} href={s.url} className={linkClass}>
              {s.label}
            </SmartLink>
          ))}
          <a href="#top" className={`${linkClass} gap-2`}>
            Back to top <ArrowUp className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
