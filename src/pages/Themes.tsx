import { useEffect } from "react";
import { ArrowLeft, Check, ExternalLink, MonitorPlay } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Theme = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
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
    tags: ["Florist", "Flower delivery", "Gifts", "eCommerce"],
    highlights: [
      "Live day-sheet hero with occasion buttons",
      "Perforated product cards and calendar-style prices",
      "Three palettes: Weekday, Holiday and Almanac",
    ],
    storeUrl: "https://apps.odoo.com/apps/themes/20.0/theme_dayleaf",
  },
  {
    slug: "theme_potmark",
    name: "Potmark",
    tagline: "Plants that will like it here",
    description:
      "A theme for plant shops and garden centres that sell online and welcome visitors. The homepage opens on a giant nursery plant tag beside your greenhouse photo, with care links for bright windows, shady corners, pets and outdoors.",
    tags: ["Plant shop", "Garden centre", "Nursery", "eCommerce"],
    highlights: [
      "Plant-tag hero with care links, Shop plants and Plan a visit",
      "Stake-tag product cards and categories on a black nursery tray",
      "Opening hours with a map, FAQ and three palettes",
    ],
    storeUrl: "https://apps.odoo.com/apps/themes/20.0/theme_potmark",
  },
  {
    slug: "theme_kitbag",
    name: "Kitbag",
    tagline: "Gear for every court and pitch",
    description:
      "A theme for sports equipment and accessories shops. The homepage is a sports hall floor: maple boards crossed by painted court lines, one per sport, each leading to its gear, beside your product photo in a white court box.",
    tags: ["Sports shop", "Sports equipment", "Multi-sport", "eCommerce"],
    highlights: [
      "Court-line hero with one link per sport and Shop all gear",
      "Court-box product cards and categories on a blue court",
      "Team orders block, sizing FAQ and three palettes",
    ],
    storeUrl: "https://apps.odoo.com/apps/themes/20.0/theme_kitbag",
  },
  {
    slug: "theme_shelfmark",
    name: "Shelfmark",
    tagline: "New books. Good paper.",
    description:
      "A theme for independent bookshops with a stationery counter. The site is printed like a small-press catalogue: blue and pink inks on newsprint, condensed headlines and typewriter labels, with a title and author search on the first screen.",
    tags: ["Bookshop", "Stationery", "Books", "eCommerce"],
    highlights: [
      "Catalogue hero with title and author search and Browse books",
      "Shelf boxes on a pink halftone band and books in white windows",
      "Stationery counter, special orders, gift wrap FAQ and three palettes",
    ],
    storeUrl: "https://apps.odoo.com/apps/themes/20.0/theme_shelfmark",
  },
  {
    slug: "theme_dosewell",
    name: "Dosewell",
    tagline: "Medicines, explained before you buy.",
    description:
      "A theme for community pharmacies selling over-the-counter medicines online. The homepage opens like a patient information leaflet: one green ink on thin paper, fold creases between panels and numbered sections, with product search, shop by need and the prescription steps on the first screen.",
    tags: ["Pharmacy", "Chemist", "Medicines", "eCommerce"],
    highlights: [
      "Leaflet hero with ingredient search, needs list and Send a prescription",
      "Ruled product rows with strength and pack size, and shop by need",
      "Ask a pharmacist note, prescriptions FAQ and three palettes",
    ],
    storeUrl: "https://apps.odoo.com/apps/themes/20.0/theme_dosewell",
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
        <h2 className="font-display text-2xl font-bold text-foreground mb-1">{theme.name}</h2>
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

const PAGE_URL = "https://algorid.com/theme/";
const PAGE_TITLE = "Odoo Website Themes | Algorid";
const PAGE_DESCRIPTION =
  "Odoo website themes by Algorid for watch shops, florists, garden centres, sports shops, bookshops and pharmacies. Standard Odoo blocks, editable in the website builder, each with a live demo.";

// Head tags for this route. The prerender step snapshots them into the static HTML.
const PAGE_HEAD: [string, string, string][] = [
  ["name", "description", PAGE_DESCRIPTION],
  ["property", "og:url", PAGE_URL],
  ["property", "og:title", PAGE_TITLE],
  ["property", "og:description", PAGE_DESCRIPTION],
  ["property", "og:image", "https://algorid.com/theme/theme_nebula/og.jpg"],
  ["name", "twitter:url", PAGE_URL],
  ["name", "twitter:title", PAGE_TITLE],
  ["name", "twitter:description", PAGE_DESCRIPTION],
  ["name", "twitter:image", "https://algorid.com/theme/theme_nebula/og.jpg"],
];

const themesJsonLd = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": PAGE_URL,
      url: PAGE_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@type": "WebSite", name: "Algorid", url: "https://algorid.com/" },
      mainEntity: { "@id": `${PAGE_URL}#themes` },
    },
    {
      "@type": "ItemList",
      "@id": `${PAGE_URL}#themes`,
      itemListElement: themes.map((theme, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `https://algorid.com/theme/${theme.slug}/`,
        name: `${theme.name} Theme for Odoo`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Algorid", item: "https://algorid.com/" },
        { "@type": "ListItem", position: 2, name: "Odoo themes", item: PAGE_URL },
      ],
    },
  ],
});

const Themes = () => {
  useEffect(() => {
    document.title = PAGE_TITLE;
    const restore: (() => void)[] = [];
    const canonical = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonical?.getAttribute("href");
    canonical?.setAttribute("href", PAGE_URL);
    restore.push(() => prevCanonical && canonical?.setAttribute("href", prevCanonical));
    for (const [attr, key, value] of PAGE_HEAD) {
      let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      const prev = tag.getAttribute("content");
      tag.setAttribute("content", value);
      restore.push(() => (prev === null ? tag?.remove() : tag?.setAttribute("content", prev)));
    }
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.text = JSON.stringify(themesJsonLd());
    document.head.appendChild(ld);
    restore.push(() => ld.remove());
    return () => restore.forEach((fn) => fn());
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
              Odoo Community and Enterprise
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Website themes for <span className="gradient-text">Odoo</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Ready-made shop designs built from standard Odoo blocks, so your team can edit every page in the
              website builder. Open a live demo to click through the homepage before you buy.
            </p>
          </header>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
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
