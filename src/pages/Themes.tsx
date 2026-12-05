import { useEffect } from "react";
import { ArrowLeft, Check, ExternalLink, MonitorPlay } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Theme = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: string;
  tags: string[];
  highlights: string[];
  // Odoo Apps page; an empty link shows "Coming soon".
  storeUrl: string;
};

const themes: Theme[] = [
  {
    slug: "theme_nebula",
    name: "Nebula",
    tagline: "Every second, accounted for",
    description:
      "A dark, precise theme for watch shops, jewellers and precision-instrument stores. A detector-dial hero on a star field, wide technical headings and outlined signal-yellow buttons.",
    price: "$99",
    tags: ["Watches", "Jewellery", "Luxury", "eCommerce"],
    highlights: [
      "Full-height hero, steps strip, FAQ and contact banner",
      "Category and product blocks with Odoo eCommerce",
      "Two dark palettes, editable in the website builder",
    ],
    storeUrl: "https://apps.odoo.com/apps/themes/20.0/theme_nebula",
  },
  {
    slug: "theme_dayleaf",
    name: "Dayleaf",
    tagline: "Flowers for the day that matters",
    description:
      "A theme for online florists and flower delivery shops. The homepage opens on a tear-off calendar sheet with today's date beside your bouquet photo, with occasion buttons right under the headline.",
    price: "$99",
    tags: ["Florist", "Flower delivery", "Gifts", "eCommerce"],
    highlights: [
      "Live day-sheet hero with occasion buttons",
      "Perforated product cards and calendar-style prices",
      "Three palettes: Weekday, Holiday and Almanac",
    ],
    storeUrl: "https://apps.odoo.com/apps/themes/20.0/theme_dayleaf",
  },
];

const ThemeCard = ({ theme }: { theme: Theme }) => {
  const demo = `/theme/${theme.slug}/`;
  return (
    <article className="glass-card rounded-2xl overflow-hidden flex flex-col">
      <a href={demo} className="block group" aria-label={`Open the ${theme.name} live demo`}>
        <img
          src={`/theme/${theme.slug}/cover.webp`}
          alt={`${theme.name} theme homepage`}
          width={880}
          height={440}
          loading="lazy"
          className="w-full h-auto border-b border-border transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </a>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-4 mb-1">
          <h2 className="font-display text-2xl font-bold text-foreground">{theme.name}</h2>
          <span className="font-display text-xl font-bold text-foreground">{theme.price}</span>
        </div>
        <p className="text-primary font-semibold text-sm mb-3">{theme.tagline}</p>
        <p className="text-muted-foreground leading-relaxed mb-5">{theme.description}</p>
        <ul className="space-y-2 mb-5">
          {theme.highlights.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm">
              <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full gradient-primary flex items-center justify-center">
                <Check className="h-3 w-3 text-primary-foreground" />
              </span>
              <span className="text-foreground/90">{item}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2 mb-6">
          {theme.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium">
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap gap-3">
          <a
            href={demo}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl gradient-primary text-primary-foreground font-semibold hover-lift"
          >
            <MonitorPlay className="h-4 w-4" /> Live demo
          </a>
          {theme.storeUrl ? (
            <a
              href={theme.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-border text-foreground font-semibold hover:border-primary/50 transition-colors"
            >
              Get it on Odoo Apps <ExternalLink className="h-4 w-4" />
            </a>
          ) : (
            <span className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-dashed border-border text-muted-foreground font-semibold">
              Coming soon to Odoo Apps
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

const Themes = () => {
  useEffect(() => {
    document.title = "Odoo 20 Website Themes | Algorid";
    const canonical = document.querySelector('link[rel="canonical"]');
    const prev = canonical?.getAttribute("href");
    canonical?.setAttribute("href", "https://algorid.com/theme/");
    return () => {
      if (prev) canonical?.setAttribute("href", prev);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 lg:pt-36 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <a
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Algorid
          </a>

          <header className="mb-12 max-w-3xl">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
              Odoo 20 · Community and Enterprise
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Website themes for <span className="gradient-text">Odoo</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Ready-made shop designs built from standard Odoo blocks, so your team can edit every page in the
              website builder. Open a live demo to click through the homepage before you buy.
            </p>
          </header>

          <div className="grid md:grid-cols-2 gap-8">
            {themes.map((theme) => (
              <ThemeCard key={theme.slug} theme={theme} />
            ))}
          </div>

          <p className="mt-12 pt-6 border-t border-border text-sm text-muted-foreground">
            Need changes to a theme, or a design of your own? Write to{" "}
            <a href="mailto:contact@algorid.com" className="text-primary underline underline-offset-4">
              contact@algorid.com
            </a>
            . We also offer Odoo customization and migration services.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Themes;
