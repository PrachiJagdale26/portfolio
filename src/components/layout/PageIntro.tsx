import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Top of every inner page: clears the fixed header and supplies the page's h1.
export function PageIntro({ label, title, intro, action }: { label: string; title: ReactNode; intro?: ReactNode; action?: ReactNode }) {
  return (
    <div className="page-x pt-40 lg:pt-36">
      <SectionHeading as="h1" label={label} title={title} intro={intro} action={action} />
    </div>
  );
}
