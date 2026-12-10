"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SlantedFrame from "@/components/ui/slanted-frame";
import type { HeroSlide } from "@/data/hero-slides";
import { cn } from "@/lib/utils";

interface HeroSliderProps {
  slides: HeroSlide[];
  className?: string;
}

const SLIDE_DURATION_MS = 6000;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const subscribeToReducedMotion = (onChange: () => void): (() => void) => {
  const media = window.matchMedia(REDUCED_MOTION_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

const getReducedMotion = (): boolean =>
  window.matchMedia(REDUCED_MOTION_QUERY).matches;

/** Carrossel automático com a moldura recortada da marca. */
const HeroSlider = ({ slides, className }: HeroSliderProps) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotion,
    () => false,
  );

  const total = slides.length;
  const autoplay = total > 1 && !prefersReducedMotion;
  const isRunning = autoplay && !isPaused;

  const goTo = (index: number): void => setActiveIndex((index + total) % total);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const timeout = window.setTimeout(
      () => setActiveIndex((current) => (current + 1) % total),
      SLIDE_DURATION_MS,
    );

    return () => window.clearTimeout(timeout);
  }, [activeIndex, isRunning, total]);

  return (
    <div
      role="group"
      aria-roledescription="carrossel"
      aria-label="Imagens de produtos e materiais"
      className={className}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <SlantedFrame slant="left">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;

          return (
            <div
              key={slide.src}
              aria-hidden={!isActive}
              inert={!isActive}
              className={cn(
                "absolute inset-0 transition-[opacity,transform] duration-[900ms,1400ms] ease-out motion-reduce:transition-none",
                isActive ? "scale-100 opacity-100" : "scale-[1.06] opacity-0",
              )}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(min-width: 1264px) 600px, (min-width: 1024px) 48vw, 100vw"
                preload={index === 0}
                className="object-cover"
              />
            </div>
          );
        })}
      </SlantedFrame>

      {total > 1 && (
        <div className="mt-8 flex items-center justify-between gap-4 pl-3 sm:mt-9 sm:pl-4 lg:pl-6">
          <div className="flex flex-1 items-center gap-2" role="tablist" aria-label="Escolher imagem">
            {slides.map((slide, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Imagem ${index + 1} de ${total}`}
                  onClick={() => goTo(index)}
                  className="group relative h-6 w-12 shrink-0 sm:w-16"
                >
                  <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 -skew-x-[24deg] overflow-hidden bg-white/20 transition-colors group-hover:bg-white/35">
                    <span
                      key={isActive ? `active-${activeIndex}` : "idle"}
                      className={cn(
                        "absolute inset-0 origin-left bg-brand-orange",
                        isActive && autoplay
                          ? "animate-progress"
                          : isActive
                            ? "scale-x-100"
                            : "scale-x-0",
                      )}
                      style={
                        {
                          "--slide-duration": `${SLIDE_DURATION_MS}ms`,
                          animationPlayState: isPaused ? "paused" : "running",
                        } as CSSProperties
                      }
                    />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex gap-2">
            {(
              [
                { label: "Imagem anterior", Icon: ChevronLeft, step: -1 },
                { label: "Próxima imagem", Icon: ChevronRight, step: 1 },
              ] as const
            ).map(({ label, Icon, step }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                onClick={() => goTo(activeIndex + step)}
                className="flex size-10 items-center justify-center rounded-control border border-white/25 text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <Icon className="size-5" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroSlider;
