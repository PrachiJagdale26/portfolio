"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Play } from "lucide-react";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import type { NavItem } from "@/lib/sections";
import { SmartLink } from "@/components/ui/SmartLink";
import { buttonClass } from "@/components/ui/Button";
import { ThemeToggle } from "./ThemeToggle";

function isActive(pathname: string, href: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const target = href.replace(/\/+$/, "") || "/";
  return target === "/" ? path === "/" : path === target || path.startsWith(`${target}/`);
}

export function Header({ nav }: { nav: NavItem[] }) {
  const pathname = usePathname();

  return (
    <header className="page-x fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
        <Link
          href="/"
          className="order-1 flex min-h-11 flex-col justify-center font-serif text-lg leading-[1.05]"
          aria-label={`${profile.firstName} ${profile.lastName}, home`}
        >
          <span>{profile.firstName}</span>
          <span className="italic text-muted">{profile.lastName}</span>
        </Link>

        <nav
          aria-label="Main"
          className="no-scrollbar order-3 -mx-1 w-[calc(100%+0.5rem)] overflow-x-auto lg:order-2 lg:mx-auto lg:w-auto"
        >
          <ul className="mx-1 flex w-max gap-1 rounded-full border border-line p-1">
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="relative">
                  {active ? (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  ) : null}
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative z-10 flex h-10 items-center rounded-full px-4 font-mono text-xs uppercase tracking-[0.14em] transition-opacity duration-200 ${
                      active ? "text-bg" : "text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="order-2 ml-auto flex items-center gap-2 lg:order-3 lg:ml-0">
          {site.features.intro ? (
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("intro:play"))}
              className={buttonClass("ghost", "hidden px-3 font-mono text-xs uppercase tracking-[0.14em] sm:inline-flex")}
            >
              <Play className="size-3.5" aria-hidden /> Watch intro
            </button>
          ) : null}
          <SmartLink
            href={profile.resumeUrl}
            className={buttonClass("outline", "px-4 font-mono text-xs uppercase tracking-[0.14em]")}
          >
            Resume
          </SmartLink>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
