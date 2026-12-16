"use client";

import Image from "next/image";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { LocaleContext } from "@/app/locale-provider";

export interface CarouselAsset {
  fields?: {
    title?: string;
    description?: string;
    file?: {
      url: string;
      details?: { image?: { width: number; height: number } };
    };
  };
}

const COPY = {
  en: {
    hint: "Swipe or use the arrows to browse the slides",
    previous: "Previous slide",
    next: "Next slide",
    carousel: "Image carousel",
    slide: (n: number, total: number) => `Slide ${n} of ${total}`,
    goTo: (n: number) => `Go to slide ${n}`,
  },
  es: {
    hint: "Desliza o usa las flechas para ver las diapositivas",
    previous: "Diapositiva anterior",
    next: "Siguiente diapositiva",
    carousel: "Carrusel de imágenes",
    slide: (n: number, total: number) => `Diapositiva ${n} de ${total}`,
    goTo: (n: number) => `Ir a la diapositiva ${n}`,
  },
};

// Slide width is capped so the portrait graphics stay readable but never
// fill an entire desktop screen. The scroller's padding is derived from the
// same value so the first and last slides can sit in the center.
const SLIDE_WIDTH = "min(80vw, 420px)";

function ImageCarousel(props: { heading?: string; slides: CarouselAsset[] }) {
  const locale = useContext(LocaleContext);
  const copy = locale?.isEnglish === false ? COPY.es : COPY.en;

  const slides = props.slides.filter((slide) => slide?.fields?.file?.url);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const firstUrl = slides[0]?.fields?.file?.url;

  // Start from the first slide again whenever the language (and so the set of
  // slides) changes.
  useEffect(() => {
    setActive(0);
    scrollerRef.current?.scrollTo({ left: 0 });
  }, [firstUrl]);

  const scrollToIndex = useCallback((index: number) => {
    const scroller = scrollerRef.current;
    const slide = scroller?.children[index] as HTMLElement | undefined;
    if (!scroller || !slide) return;
    scroller.scrollTo({
      left: slide.offsetLeft - (scroller.clientWidth - slide.clientWidth) / 2,
      behavior: "smooth",
    });
  }, []);

  // Work out which slide is centered as the user scrolls or swipes.
  const handleScroll = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const center = scroller.scrollLeft + scroller.clientWidth / 2;
    let closest = 0;
    let closestDistance = Infinity;
    Array.from(scroller.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const distance = Math.abs(el.offsetLeft + el.clientWidth / 2 - center);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = i;
      }
    });
    setActive(closest);
  }, []);

  const goTo = (index: number) =>
    scrollToIndex(Math.min(Math.max(index, 0), slides.length - 1));

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    }
  };

  if (slides.length === 0) return null;

  return (
    <section
      className="my-12 md:my-16 text-primary"
      aria-roledescription="carousel"
      aria-label={props.heading || copy.carousel}
      onKeyDown={handleKeyDown}
    >
      {props.heading && (
        <h2 className="text-center px-6 pb-2">{props.heading}</h2>
      )}
      <p className="text-center text-sm px-6 pb-6">{copy.hint}</p>

      <div className="relative">
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          tabIndex={0}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          style={{ paddingInline: `calc((100% - ${SLIDE_WIDTH}) / 2)` }}
        >
          {slides.map((slide, index) => {
            const file = slide.fields!.file!;
            const width = file.details?.image?.width ?? 800;
            const height = file.details?.image?.height ?? 1000;
            return (
              <div
                key={file.url}
                role="group"
                aria-roledescription="slide"
                aria-label={copy.slide(index + 1, slides.length)}
                className="shrink-0 snap-center"
                style={{ width: SLIDE_WIDTH }}
              >
                <Image
                  src={`https:${file.url}`}
                  alt={slide.fields?.description || slide.fields?.title || ""}
                  width={width}
                  height={height}
                  sizes="(min-width: 525px) 420px, 80vw"
                  quality={90}
                  draggable={false}
                  className="w-full h-auto rounded-2xl shadow-lg select-none"
                />
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => goTo(active - 1)}
          disabled={active === 0}
          aria-label={copy.previous}
          className="hidden sm:flex absolute left-4 lg:left-[12%] top-1/2 -translate-y-1/2 h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-opacity hover:bg-primary/90 disabled:opacity-30 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => goTo(active + 1)}
          disabled={active === slides.length - 1}
          aria-label={copy.next}
          className="hidden sm:flex absolute right-4 lg:right-[12%] top-1/2 -translate-y-1/2 h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-opacity hover:bg-primary/90 disabled:opacity-30 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col items-center gap-3 pt-2">
        <p className="text-sm font-semibold" aria-live="polite">
          {active + 1} / {slides.length}
        </p>
        <div className="flex flex-wrap justify-center gap-2 px-6">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goTo(index)}
              aria-label={copy.goTo(index + 1)}
              aria-current={index === active}
              className={`h-3 w-3 rounded-full border border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                index === active ? "bg-primary" : "bg-transparent"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ImageCarousel;
