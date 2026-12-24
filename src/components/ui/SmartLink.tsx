import Link from "next/link";
import type { ReactNode } from "react";
import { asset, isExternal, isLive } from "@/lib/links";

interface Props {
  href: string | undefined;
  className?: string;
  children: ReactNode;
  /** Class for the inactive fallback; defaults to className. */
  inactiveClassName?: string;
  "aria-label"?: string;
  download?: boolean;
}

// Routes go through next/link (which adds basePath), files in public/ and
// external URLs use a plain anchor. Unset links render as a dimmed label so a
// placeholder never becomes a dead link.
export function SmartLink({ href, className, children, inactiveClassName, download, ...rest }: Props) {
  if (!isLive(href)) {
    return (
      <span
        className={`${inactiveClassName ?? className ?? ""} cursor-not-allowed opacity-45`}
        title="Link not set yet"
        aria-disabled="true"
      >
        {children}
      </span>
    );
  }

  if (isExternal(href)) {
    const newTab = !href.startsWith("mailto:");
    return (
      <a
        href={href}
        className={className}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  // A path with a file extension is a static file, not a page.
  if (/\.[a-z0-9]+$/i.test(href)) {
    return (
      <a href={asset(href)} className={className} download={download} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}
