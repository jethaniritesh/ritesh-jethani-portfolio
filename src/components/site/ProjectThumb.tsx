import { withBase } from "@/lib/paths";

/**
 * Project cover. Shows the real image when one is set in the data file, otherwise a neutral
 * illustrated placeholder (no real figures) so cards look finished before screenshots exist.
 */
export function ProjectThumb({
  src,
  title,
  variant = 0,
  eager = false,
}: {
  src: string;
  title: string;
  variant?: number;
  eager?: boolean;
}) {
  if (src) {
    return (
      <img
        src={withBase(src)}
        alt={`${title} preview`}
        width={1200}
        height={750}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="aspect-[16/10] w-full object-cover"
      />
    );
  }

  const bars = [
    [38, 62, 48, 80, 56, 92, 70],
    [70, 52, 84, 44, 66, 58, 90],
    [50, 76, 60, 94, 42, 68, 82],
    [88, 60, 72, 46, 80, 54, 64],
  ][variant % 4] ?? [40, 60, 50, 80, 55, 90, 70];

  return (
    <svg
      viewBox="0 0 400 250"
      role="img"
      aria-label={`Placeholder preview for ${title}`}
      className="block aspect-[16/10] w-full bg-navy"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="250" className="fill-navy" />
      {/* top bar */}
      <rect x="20" y="18" width="110" height="10" rx="5" className="fill-navy-foreground/70" />
      <rect x="320" y="16" width="60" height="14" rx="7" className="fill-teal" />
      {/* KPI tiles */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={20 + i * 92} y="44" width="84" height="42" rx="8" className="fill-navy-foreground/10" />
          <rect x={30 + i * 92} y="54" width="34" height="6" rx="3" className="fill-navy-foreground/40" />
          <rect
            x={30 + i * 92}
            y="68"
            width={44 + ((i + variant) % 3) * 8}
            height="9"
            rx="4.5"
            className={i === variant % 4 ? "fill-teal" : "fill-navy-foreground/80"}
          />
        </g>
      ))}
      {/* bar chart */}
      <rect x="20" y="100" width="228" height="130" rx="10" className="fill-navy-foreground/10" />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={38 + i * 28}
          y={216 - h}
          width="16"
          height={h}
          rx="3"
          className={i % 2 === 0 ? "fill-primary" : "fill-teal"}
        />
      ))}
      {/* donut */}
      <rect x="260" y="100" width="120" height="130" rx="10" className="fill-navy-foreground/10" />
      <circle cx="320" cy="158" r="30" fill="none" strokeWidth="14" className="stroke-navy-foreground/25" />
      <circle
        cx="320"
        cy="158"
        r="30"
        fill="none"
        strokeWidth="14"
        strokeDasharray={`${90 + variant * 18} 400`}
        transform="rotate(-90 320 158)"
        className="stroke-teal"
      />
      <rect x="282" y="206" width="76" height="6" rx="3" className="fill-navy-foreground/40" />
    </svg>
  );
}
