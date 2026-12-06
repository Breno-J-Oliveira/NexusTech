import Image from "next/image";
import { sitePath } from "../lib/site";
import type { Media } from "../content/types";

export function ProjectImage({ media, eager = false, decorative = false, sizes }: {
  media: Media; eager?: boolean; decorative?: boolean; sizes?: string;
}) {
  return <Image unoptimized src={sitePath(media.src)} width={media.width} height={media.height}
    alt={decorative ? "" : media.alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} sizes={sizes} />;
}
