/* eslint-disable @next/next/no-img-element -- static export with unoptimized
   images: next/image adds nothing here and does not apply basePath to src. */
import { asset } from "@/lib/links";

interface Props {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

export function Img({ src, alt, className, width, height, priority }: Props) {
  return (
    <img
      src={asset(src)}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      {...(priority ? { fetchPriority: "high" as const } : {})}
    />
  );
}
