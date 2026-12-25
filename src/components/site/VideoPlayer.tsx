import { Play } from "lucide-react";

import { withBase } from "@/lib/paths";

/** Turns a normal share link into an embeddable one. Returns null for direct video files. */
function toEmbedUrl(url: string): string | null {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt?.[1]) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo?.[1]) return `https://player.vimeo.com/video/${vimeo[1]}`;
  const drive = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (drive?.[1]) return `https://drive.google.com/file/d/${drive[1]}/preview`;
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url)) return null;
  return /^https?:/i.test(url) ? url : null;
}

export function VideoPlayer({
  url,
  title,
  poster,
  placeholderText,
}: {
  url: string;
  title: string;
  poster?: string;
  placeholderText: string;
}) {
  const frame = "aspect-video w-full overflow-hidden rounded-2xl border border-border shadow-card";

  if (!url) {
    return (
      <div
        role="img"
        aria-label={`${title} (placeholder)`}
        className={`${frame} flex flex-col items-center justify-center gap-4 bg-navy p-6 text-center`}
      >
        <span className="flex size-16 items-center justify-center rounded-full bg-navy-foreground/10 text-navy-foreground ring-1 ring-navy-foreground/25">
          <Play className="size-6 translate-x-0.5" aria-hidden="true" />
        </span>
        <p className="max-w-xs text-sm text-navy-muted">{placeholderText}</p>
      </div>
    );
  }

  const embed = toEmbedUrl(url);
  if (embed) {
    return (
      <div className={`${frame} bg-navy`}>
        <iframe
          src={embed}
          title={title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          className="size-full border-0"
        />
      </div>
    );
  }

  return (
    <div className={`${frame} bg-navy`}>
      <video
        controls
        preload="none"
        playsInline
        {...(poster ? { poster: withBase(poster) } : {})}
        className="size-full"
        aria-label={title}
      >
        <source src={withBase(url)} />
      </video>
    </div>
  );
}
