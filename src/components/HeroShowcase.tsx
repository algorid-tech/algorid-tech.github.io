import { useEffect, useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import fetchScreenshot from "@/assets/algorid-fetch-screenshot.png";

type Slide = {
  name: string;
  kind: string;
  href: string;
  url: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  // Seconds on screen. Tall pages scroll top to bottom, wide ones pan left to right.
  seconds: number;
  motion: "scroll" | "pan";
};

const slides: Slide[] = [
  {
    name: "Nebula",
    kind: "Odoo theme",
    href: "/theme/theme_nebula/",
    url: "algorid.com/theme/theme_nebula",
    image: "/theme/theme_nebula/fullpage.webp",
    alt: "Nebula theme homepage for watch shops, from the dial hero down to the footer",
    width: 1280,
    height: 2242,
    seconds: 9,
    motion: "scroll",
  },
  {
    name: "Dayleaf",
    kind: "Odoo theme",
    href: "/theme/theme_dayleaf/",
    url: "algorid.com/theme/theme_dayleaf",
    image: "/theme/theme_dayleaf/fullpage.webp",
    alt: "Dayleaf theme homepage for florists, from the calendar-sheet hero down to the footer",
    width: 1280,
    height: 2716,
    seconds: 10,
    motion: "scroll",
  },
  {
    name: "Algorid Fetch",
    kind: "Download manager",
    href: "/algorid-fetch",
    url: "algorid.com/algorid-fetch",
    image: fetchScreenshot,
    alt: "Algorid Fetch main window downloading three files over several connections",
    width: 1180,
    height: 640,
    seconds: 7,
    motion: "pan",
  },
];

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
};

/**
 * Live preview of Algorid work for the hero: a browser window that cycles
 * through the theme demos (scrolling their full homepage) and Algorid Fetch.
 * Pauses on hover or keyboard focus; with reduced motion it stays still and
 * only changes when a tab is chosen.
 */
const HeroShowcase = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const slide = slides[active];
  const next = () => setActive((i) => (i + 1) % slides.length);
  const playState = paused ? "paused" : "running";

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <a
        href={slide.href}
        className="group block rounded-2xl border border-border bg-card overflow-hidden shadow-[0_24px_60px_-20px_rgb(15_23_42/0.35)] dark:shadow-[0_24px_60px_-16px_rgb(0_0_0/0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        aria-label={`Open ${slide.name}: ${slide.kind}`}
      >
        <div className="flex items-center gap-3 px-4 h-11 border-b border-border bg-muted/60">
          <div className="flex-1 min-w-0 flex items-center gap-2 h-7 px-3 rounded-md bg-background text-xs text-muted-foreground">
            <Lock className="h-3 w-3 flex-shrink-0" aria-hidden="true" />
            <span className="truncate">{slide.url}</span>
          </div>
          <span className="flex items-center gap-1 text-xs font-semibold text-foreground/80 group-hover:text-primary transition-colors">
            Open <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden bg-muted [container-type:inline-size]">
          {slides.map((item, index) => {
            const isActive = index === active;
            return (
              <img
                key={item.name}
                src={item.image}
                alt={isActive ? item.alt : ""}
                aria-hidden={!isActive}
                width={item.width}
                height={item.height}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                className={`absolute left-0 top-0 transition-opacity duration-700 ease-out ${
                  isActive ? "opacity-100" : "opacity-0"
                } ${item.motion === "scroll" ? "w-full h-auto" : "h-full w-auto max-w-none"}`}
                style={
                  isActive && !reduced
                    ? {
                        animation: `hero-page-${item.motion} ${item.seconds}s cubic-bezier(0.45, 0, 0.55, 1) both`,
                        animationPlayState: playState,
                      }
                    : undefined
                }
              />
            );
          })}
        </div>
      </a>

      <div className="mt-4 grid grid-cols-3 gap-2" role="tablist" aria-label="Algorid work">
        {slides.map((item, index) => {
          const isActive = index === active;
          return (
            <button
              key={item.name}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(index)}
              className={`relative overflow-hidden rounded-xl px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isActive ? "bg-card border border-border shadow-sm" : "border border-transparent hover:bg-card/60"
              }`}
            >
              <span className={`block truncate text-[13px] sm:text-sm font-semibold ${isActive ? "text-foreground" : "text-foreground/70"}`}>
                {item.name}
              </span>
              <span className="hidden sm:block truncate text-xs text-muted-foreground">{item.kind}</span>
              <span className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-border" aria-hidden="true">
                {isActive && (
                  <span
                    key={active}
                    className="block h-full rounded-full gradient-primary origin-left"
                    style={
                      reduced
                        ? { transform: "scaleX(1)" }
                        : {
                            animation: `hero-progress ${item.seconds}s linear both`,
                            animationPlayState: playState,
                          }
                    }
                    onAnimationEnd={next}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default HeroShowcase;
