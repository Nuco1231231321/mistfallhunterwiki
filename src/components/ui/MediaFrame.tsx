import Image from "next/image";
import type {ImageAsset} from "@/lib/types";

type MediaFrameProps = {
  image?: ImageAsset;
  priority?: boolean;
  variant?: "standard" | "card";
  showCaption?: boolean;
};

export function MediaFrame({image, priority = false, variant = "standard", showCaption = true}: MediaFrameProps) {
  if (!image) {
    return null;
  }

  const aspect =
    image.aspectRatio === "3:4"
      ? "aspect-[3/4]"
      : image.aspectRatio === "4:3"
        ? "aspect-[4/3]"
        : image.aspectRatio === "1:1"
          ? "aspect-square"
          : "aspect-video";

  return (
    <figure className="bg-ink-black">
      <div className={`relative ${aspect} overflow-hidden`}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes={variant === "card" ? "(max-width: 768px) 100vw, 33vw" : "(max-width: 768px) 100vw, 50vw"}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
          {showCaption ? (
        <figcaption className="bg-ink-black px-3 py-2 text-[11px] text-pure-white/80">
          {mediaSourceLabel(image.sourceType)}. {image.usageNote}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function HeroBackdrop({image, priority = false}: MediaFrameProps) {
  if (!image) {
    return null;
  }

  return (
    <figure className="absolute inset-0 -z-10 bg-ink-black">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.72)_42%,rgba(0,0,0,0.28)_72%,rgba(0,0,0,0.72)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_18%,rgba(155,240,11,0.22),transparent_32%),linear-gradient(180deg,rgba(0,0,0,0.18),rgba(0,0,0,0.82))]" />
      <figcaption
        aria-hidden="true"
        className="absolute bottom-3 right-3 max-w-[min(460px,calc(100%-24px))] bg-ink-black/75 px-3 py-2 text-[11px] text-pure-white/75 backdrop-blur"
      >
        {mediaSourceLabel(image.sourceType)}. {image.usageNote}
      </figcaption>
    </figure>
  );
}

function mediaSourceLabel(sourceType: ImageAsset["sourceType"]) {
  if (sourceType === "official-site") {
    return "Official art";
  }
  if (sourceType === "steam") {
    return "Steam asset";
  }
  if (sourceType === "developer-video") {
    return "Trailer image";
  }
  if (sourceType === "captured-gameplay") {
    return "Gameplay capture";
  }
  if (sourceType === "press-kit") {
    return "Press asset";
  }
  return "Community image";
}
