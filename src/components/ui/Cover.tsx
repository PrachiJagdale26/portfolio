"use client";

import { useEffect, useRef } from "react";
import type { ImageRef } from "@/content/types";
import { asset } from "@/lib/links";
import { Img } from "./Img";

interface Props {
  image: ImageRef;
  /** Optional muted, looping video (MP4). The image is its poster frame. */
  video?: string;
  /** Empty for decorative uses where the title is already next to it. */
  alt?: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

// A project cover: the image, or a silent looping video with the image as its
// poster. With reduced motion the video stays paused on the poster frame.
export function Cover({ image, video, alt = image.alt, className, width, height, priority }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (mq.matches) el.pause();
      else el.play().catch(() => {});
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (!video) {
    return <Img src={image.src} alt={alt} width={width} height={height} priority={priority} className={className} />;
  }

  return (
    <video
      ref={ref}
      className={className}
      width={width}
      height={height}
      poster={asset(image.src)}
      muted
      loop
      playsInline
      preload={priority ? "auto" : "metadata"}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
    >
      <source src={asset(video)} type="video/mp4" />
    </video>
  );
}
