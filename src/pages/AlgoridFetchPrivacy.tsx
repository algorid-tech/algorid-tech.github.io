import { useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Ban,
  Cookie,
  Fingerprint,
  HardDrive,
  Laptop,
  Link2,
  Puzzle,
  Settings,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import fetchIcon from "@/assets/algorid-fetch-icon.png";

const EFFECTIVE_DATE = "25 November 2026";
const CONTACT_EMAIL = "contact@algorid.com";
const SOURCE_URL = "https://github.com/gmostafa1210/algorid-fetch";

const handled = [
  {
    icon: Link2,
    title: "Download details",
    text: "The address of a download or video, the page it came from, and the file name.",
  },
  {
    icon: Cookie,
    title: "Cookies for that address",
    text: "Read only at the moment a download is handed to the app, so sites you are signed in to keep working.",
  },
  {
    icon: Fingerprint,
    title: "User-agent string",
    text: "Your browser's user-agent, so the site sees the same browser.",
  },
  {
    icon: Settings,
    title: "Its own settings",
    text: "Extension settings and the local connection details for the app, kept in the browser's extension storage.",
  },
];

const never = [
  "Send data to the developer or any third party",
  "Analytics, ads or trackers",
  "Remote code",
  "Selling or sharing your data",
];

const control = [
  <>Turn off <strong className="text-foreground">Catch browser downloads</strong> or the video button in the extension at any time.</>,
  "Clear the history in the app, or remove downloads one by one.",
  "Uninstall the extension or the app whenever you like. Uninstalling the extension deletes its stored settings.",
];

const Section = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
  <section id={id} className="scroll-mt-28 border-t border-border pt-10 mt-10 first:border-0 first:pt-0 first:mt-0">
    <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-4">{title}</h2>
    {children}
  </section>
);

const Code = ({ children }: { children: React.ReactNode }) => (
  <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">{children}</code>
);

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80"
    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
  >
    {children}
  </a>
);

const FlowNode = ({ icon: Icon, label, sub }: { icon: typeof Puzzle; label: string; sub: string }) => (
  <div className="flex flex-1 min-w-0 items-center gap-3 rounded-xl border border-border bg-background px-4 py-3">
    <span className="flex-shrink-0 w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
      <Icon className="h-4 w-4 text-primary-foreground" />
    </span>
    <div className="min-w-0">
      <p className="font-semibold text-foreground text-sm leading-tight">{label}</p>
      <p className="text-xs text-muted-foreground leading-tight mt-0.5">{sub}</p>
    </div>
  </div>
);

const Arrow = () => (
  <ArrowRight className="h-5 w-5 flex-shrink-0 self-center text-primary rotate-90 sm:rotate-0" aria-hidden="true" />
);

const AlgoridFetchPrivacy = () => {
  useEffect(() => {
    document.title = "Privacy Policy | Algorid Fetch";
    const canonical = document.querySelector('link[rel="canonical"]');
    const prev = canonical?.getAttribute("href");
    canonical?.setAttribute("href", "https://algorid.com/algorid-fetch/privacy-policy");
    const description = document.querySelector('meta[name="description"]');
    const prevDescription = description?.getAttribute("content");
    description?.setAttribute("content", "Privacy policy for the Algorid Fetch browser extension and desktop app.");
    return () => {
      if (prev) canonical?.setAttribute("href", prev);
      if (prevDescription) description?.setAttribute("content", prevDescription);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 lg:pt-36 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <a
            href="/algorid-fetch"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Algorid Fetch
          </a>

          <header className="flex items-center gap-4 mb-10">
            <img src={fetchIcon} alt="Algorid Fetch icon" className="h-14 w-14 rounded-2xl" />
            <div>
              <p className="text-primary font-semibold text-sm uppercase tracking-wider">Algorid Fetch</p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground">Privacy Policy</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Browser extension (Chrome and Firefox) and desktop app · Effective {EFFECTIVE_DATE}
              </p>
            </div>
          </header>

          {/* Summary: the one thing a reviewer or user needs to know, with the data path drawn out. */}
          <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-primary/5 p-6 sm:p-8 mb-12">
            <div className="flex items-start gap-3 mb-6">
              <ShieldCheck className="h-6 w-6 flex-shrink-0 text-primary mt-0.5" />
              <p className="text-foreground text-base sm:text-lg leading-relaxed">
                <strong>Everything stays on your computer.</strong> The extension passes download details only to the
                Algorid Fetch app on the same computer. Nothing is sent to the developer or to anyone else. No
                analytics, no ads, no tracking.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <FlowNode icon={Puzzle} label="Browser extension" sub="Chrome or Firefox" />
              <Arrow />
              <FlowNode icon={Laptop} label="Algorid Fetch app" sub="Same computer, 127.0.0.1" />
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-dashed border-border px-4 py-2.5 text-sm text-muted-foreground">
              <Ban className="h-4 w-4 flex-shrink-0 text-destructive" />
              Developer servers, analytics, third parties: nothing is sent.
            </div>
          </div>

          <div className="text-foreground/85 text-base sm:text-lg leading-relaxed">
            <Section id="handles" title="What the extension handles">
              <div className="grid sm:grid-cols-2 gap-4">
                {handled.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="glass-card rounded-2xl p-5">
                    <Icon className="h-5 w-5 text-primary mb-3" />
                    <p className="font-semibold text-foreground mb-1">{title}</p>
                    <p className="text-[15px] text-muted-foreground leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="where" title="Where it goes">
              <p className="mb-5">
                All of this goes only to the Algorid Fetch desktop app on the same computer, through the browser's
                native messaging and the local address <Code>127.0.0.1</Code>. Nothing is sent to the developer or to
                any third party.
              </p>
              <p className="font-semibold text-foreground mb-3">The extension never contains or does:</p>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {never.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Ban className="h-4 w-4 flex-shrink-0 text-destructive mt-1.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5">The data is not sold, shared or used for any other purpose.</p>
            </Section>

            <Section id="app" title="The desktop app">
              <div className="flex gap-4">
                <HardDrive className="h-6 w-6 flex-shrink-0 text-primary mt-1" />
                <p>
                  The app keeps your download list, history and settings on your computer. It connects only to the
                  sites you download from, plus GitHub when you ask it to install or update its video components
                  (yt-dlp and Deno, and ffmpeg on Windows). After that it checks GitHub for yt-dlp updates about once
                  a week. No usage data is collected.
                </p>
              </div>
            </Section>

            <Section id="control" title="Your control">
              <ol className="space-y-3">
                {control.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 flex-shrink-0 w-7 h-7 rounded-full gradient-primary text-primary-foreground text-sm font-semibold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </Section>

            <Section id="children" title="Children">
              <p>Algorid Fetch is not directed at children and does not knowingly collect any personal information.</p>
            </Section>

            <Section id="changes" title="Changes">
              <p>If this policy changes, the new version will be posted on this page with a new effective date.</p>
            </Section>

            <Section id="contact" title="Contact">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-border p-5">
                  <p className="text-sm text-muted-foreground mb-1">Algorid</p>
                  <p><A href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</A></p>
                  <p><A href="https://algorid.com/">algorid.com</A></p>
                </div>
                <div className="rounded-xl border border-border p-5">
                  <p className="text-sm text-muted-foreground mb-1">Source code and issues</p>
                  <p className="break-all"><A href={SOURCE_URL}>github.com/gmostafa1210/algorid-fetch</A></p>
                </div>
              </div>
            </Section>

            <p className="mt-12 pt-6 border-t border-border text-sm text-muted-foreground">
              Algorid Fetch is open-source software under the MIT License. Chrome is a trademark of Google LLC and
              Firefox is a trademark of the Mozilla Foundation. Algorid Fetch is not affiliated with either.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AlgoridFetchPrivacy;
