"use client";

import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Lightbox, type LightboxImage } from "@/components/ui/Lightbox";

export function GalleryGrid({ images }: { images: LightboxImage[] }) {
  const t = useTranslations("Common");
  const [index, setIndex] = useState<number | null>(null);

  if (images.length === 0) return null;

  return (
    <>
      <div
        className={
          images.length === 1
            ? "grid grid-cols-1 gap-4"
            : images.length === 2
              ? "grid grid-cols-2 gap-4"
              : "grid grid-cols-2 gap-4 sm:grid-cols-3"
        }
      >
        {images.map((img, i) => (
          <button
            key={img.src + i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={t("openLightbox")}
            className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-brand-surface)]"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
            />
            <span className="absolute inset-0 bg-[var(--color-brand-navy)]/0 transition-colors group-hover:bg-[var(--color-brand-navy)]/15" />
          </button>
        ))}
      </div>
      <Lightbox
        images={images}
        index={index}
        onClose={() => setIndex(null)}
        onNavigate={setIndex}
      />
    </>
  );
}
