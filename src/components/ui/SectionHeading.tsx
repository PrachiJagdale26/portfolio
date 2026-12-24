import type { ReactNode } from "react";

interface Props {
  number?: string | null;
  label: string;
  title: ReactNode;
  id?: string;
  intro?: ReactNode;
  /** Pages use this as their h1; home sections use h2. */
  as?: "h1" | "h2";
  action?: ReactNode;
}

export function SectionLabel({ number, label }: { number?: string | null; label: string }) {
  return (
    <p className="label text-muted">
      {number ? <span>{number} / </span> : null}
      <span className="text-accent-text">{label}</span>
    </p>
  );
}

export function SectionHeading({ number, label, title, id, intro, as: Tag = "h2", action }: Props) {
  return (
    <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div className="max-w-4xl">
        <SectionLabel number={number} label={label} />
        <Tag id={id} className="headline mt-5">
          {title}
        </Tag>
        {intro ? <p className="mt-6 max-w-2xl text-lg text-muted">{intro}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
