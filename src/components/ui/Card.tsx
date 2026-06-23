import {Link} from "@/i18n/navigation";
import type {ImageAsset} from "@/lib/types";
import {MediaFrame} from "@/components/ui/MediaFrame";

type CardProps = {
  title: string;
  href?: string;
  description?: string;
  meta?: string;
  image?: ImageAsset;
};

export function Card({title, href, description, meta, image}: CardProps) {
  const content = (
    <article className="group h-full overflow-hidden border border-black/10 bg-pure-white shadow-[0_18px_40px_rgba(0,0,0,0.06)] transition-colors hover:border-xbox-green">
      {image ? (
        <div className="relative">
          <MediaFrame image={image} variant="card" showCaption={false} />
          <span className="absolute bottom-2 left-2 bg-ink-black/75 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-pure-white/85">
            {sourceLabel(image.sourceType)}
          </span>
        </div>
      ) : null}
      <div className="p-4">
        {meta ? (
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.075em] text-xbox-green">
            {meta}
          </p>
        ) : null}
        <h3 className="text-xl font-black leading-tight text-ink-black">{title}</h3>
        {description ? (
          <p className="mt-3 text-sm leading-6 text-graphite">{description}</p>
        ) : null}
      </div>
    </article>
  );

  if (!href) {
    return content;
  }

  return (
    <Link href={href} className="block h-full">
      {content}
    </Link>
  );
}

function sourceLabel(sourceType: ImageAsset["sourceType"]) {
  if (sourceType === "official-site") {
    return "Official art";
  }
  if (sourceType === "steam") {
    return "Steam image";
  }
  if (sourceType === "developer-video") {
    return "Trailer image";
  }
  if (sourceType === "captured-gameplay") {
    return "Gameplay";
  }
  if (sourceType === "press-kit") {
    return "Press asset";
  }
  return "Community image";
}
