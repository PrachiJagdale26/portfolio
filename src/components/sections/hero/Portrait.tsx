import { useId } from "react";
import { preload } from "react-dom";
import { profile } from "@/content/profile";
import { Img } from "@/components/ui/Img";
import { asset } from "@/lib/links";

// Original geometric backdrop: a solid disc, an offset ring, a tilted frame
// and a dot grid. Colours come from the theme so it follows the accent.
// All coordinates are in a 500×600 box; the disc is centred at (250, 300), r 190.
function Backdrop() {
  return (
    <>
      <circle cx="250" cy="300" r="190" fill="var(--accent)" />
      <circle cx="300" cy="250" r="225" fill="none" stroke="var(--accent-text)" strokeOpacity="0.35" strokeWidth="1.5" />
      <rect
        x="70"
        y="120"
        width="360"
        height="360"
        rx="48"
        fill="none"
        stroke="var(--ink)"
        strokeOpacity="0.18"
        strokeWidth="1.5"
        transform="rotate(-12 250 300)"
      />
      <g fill="var(--ink)" fillOpacity="0.35">
        {Array.from({ length: 25 }, (_, i) => (
          <circle key={i} cx={40 + (i % 5) * 18} cy={470 + Math.floor(i / 5) * 18} r="2" />
        ))}
      </g>
    </>
  );
}

// Where the square cut-out sits in the 500×600 box. Tuned for a head-and-
// shoulders photo: the head rises above the disc and the bottom edge of the
// photo falls below it, so the shoulders end on the disc's curve.
const PHOTO = { x: 35, y: 48, size: 447 };

export function Portrait() {
  const clipId = useId();

  // A normal photo (with its own background) sits in a rounded frame.
  if (profile.portraitStyle === "photo") {
    return (
      <div className="relative mx-auto aspect-[5/6] w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[440px]">
        <svg viewBox="0 0 500 600" className="absolute inset-0 size-full" aria-hidden>
          <Backdrop />
        </svg>
        <div className="absolute inset-x-[17%] bottom-[12%] top-[12%] overflow-hidden rounded-[2rem] border border-line bg-surface">
          <Img src={profile.portrait} alt={profile.portraitAlt} width={600} height={750} priority className="size-full object-cover" />
        </div>
      </div>
    );
  }

  // A transparent cut-out is drawn inside the same SVG as the backdrop and
  // clipped to "the disc, plus everything above its centre line".
  const src = asset(profile.portrait);
  preload(src, { as: "image", fetchPriority: "high" });
  return (
    <div className="relative mx-auto aspect-[5/6] w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[520px]">
      <svg viewBox="0 0 500 600" className="absolute inset-0 size-full" role="img" aria-label={profile.portraitAlt}>
        <defs>
          <clipPath id={clipId}>
            <circle cx="250" cy="300" r="190" />
            <rect x="0" y="0" width="500" height="300" />
          </clipPath>
        </defs>
        <Backdrop />
        <image
          href={src}
          x={PHOTO.x}
          y={PHOTO.y}
          width={PHOTO.size}
          height={PHOTO.size}
          preserveAspectRatio="xMidYMid meet"
          clipPath={`url(#${clipId})`}
        />
      </svg>
    </div>
  );
}
