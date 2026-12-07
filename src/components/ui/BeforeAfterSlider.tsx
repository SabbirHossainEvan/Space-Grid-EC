"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

type BeforeAfterSliderProps = {
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
  className?: string;
};

/**
 * A drag-to-reveal before/after image comparison slider.
 * Keyboard accessible: arrow keys move the divider by 4%.
 */
export function BeforeAfterSlider({
  beforeSrc,
  beforeAlt,
  afterSrc,
  afterAlt,
  className,
}: BeforeAfterSliderProps) {
  const t = useTranslations("Common");
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.min(100, Math.max(0, (x / rect.width) * 100));
    setPos(pct);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!draggingRef.current) return;
      const clientX =
        e instanceof TouchEvent ? e.touches[0]?.clientX : (e as MouseEvent).clientX;
      if (typeof clientX === "number") updateFromClientX(clientX);
    };
    const onUp = () => {
      draggingRef.current = false;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchend", onUp);
    };
  }, [updateFromClientX]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      setPos((p) => Math.max(0, p - 4));
      e.preventDefault();
    }
    if (e.key === "ArrowRight") {
      setPos((p) => Math.min(100, p + 4));
      e.preventDefault();
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[var(--color-border)] select-none",
        className,
      )}
    >
      <img
        src={afterSrc}
        alt={afterAlt}
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />
      <div
        className="absolute inset-0 h-full overflow-hidden"
        style={{ width: `${pos}%` }}
      >
        <img
          src={beforeSrc}
          alt={beforeAlt}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ width: `${containerRef.current?.clientWidth ?? 0}px` }}
          draggable={false}
        />
        <span className="absolute left-3 top-3 badge badge-dark">Before</span>
      </div>
      <span className="absolute right-3 top-3 badge badge-dark">After</span>

      <div
        className="absolute inset-y-0 z-10 flex w-1 cursor-ew-resize items-center justify-center bg-white/90 shadow-[0_0_0_1px_rgba(0,24,72,0.3)]"
        style={{ left: `calc(${pos}% - 2px)` }}
        role="slider"
        aria-valuenow={Math.round(pos)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={t("gallery")}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onMouseDown={() => {
          draggingRef.current = true;
        }}
        onTouchStart={() => {
          draggingRef.current = true;
        }}
      >
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--color-brand-navy)] bg-white text-[var(--color-brand-navy)] shadow-md flex items-center justify-center text-xs font-bold"
        >
          ⇄
        </span>
      </div>
    </div>
  );
}
