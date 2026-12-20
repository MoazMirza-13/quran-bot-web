import Image from "next/image";
import Link from "next/link";
import { StoreButtons } from "@/components/Art";
import { passage } from "@/lib/quran";
import { appStoreUrl, features, playUrl, siteUrl } from "@/lib/site";
import logo from "@/images/logo.webp";
import "./shell.css";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Link href="/" className="brand"><Image src={logo} alt="" width={34} height={34} />Quran Bot</Link>
        <nav aria-label="Footer">
          {features.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
          <a href={appStoreUrl}>App Store</a><a href={playUrl}>Google Play</a><Link href="/privacy">Privacy policy</Link>
        </nav>
      </div>
    </footer>
  );
}

type Crumb = [href: string, label: string];

/** Frame for every page except the landing page and the privacy policy. */
export default function Shell({ path, name, parents = [], title, lead, cta, credit, children }: {
  path: string; name: string; parents?: Crumb[]; title: string; lead: string; cta: [string, string]; credit?: boolean; children: React.ReactNode;
}) {
  const trail: Crumb[] = [["/", "Quran Bot"], ...parents, [path, name]];
  return (
    <div className="page">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: trail.map(([href, label], i) => ({ "@type": "ListItem", position: i + 1, name: label, item: `${siteUrl}${href === "/" ? "" : href}` })),
      }} />
      <header className="bar">
        <Link href="/" className="brand"><Image src={logo} alt="" width={34} height={34} />Quran Bot</Link>
        <a href="#get" className="get">Get the app</a>
      </header>
      <main>
        <div className="col intro">
          {parents.length > 0 && <nav aria-label="Breadcrumb" className="crumbs">{parents.map(([href, label]) => <Link key={href} href={href}>← {label}</Link>)}</nav>}
          <h1>{title}</h1>
          <p className="open">{lead}</p>
        </div>
        {children}
        {credit && (
          <p className="col credit">
            Arabic text from the <a href="https://tanzil.net">Tanzil Project</a>. Translation by Talal Itani, <a href="https://clearquran.com">ClearQuran.com</a>.
            It uses the word “God” for Allah. A translation can’t carry the full meaning of the Arabic. For rulings, ask a qualified scholar.
          </p>
        )}
      </main>
      <section className="get-app" id="get">
        <div className="col">
          <h2>{cta[0]}</h2>
          <p>{cta[1]}</p>
          <StoreButtons appStoreUrl={appStoreUrl} playUrl={playUrl} />
        </div>
      </section>
      <Footer />
    </div>
  );
}

export function Verse({ at, note }: { at: string; note?: string }) {
  const { name, ayahs } = passage(at);
  return (
    <article className="passage" id={`v${at.replace(":", "-")}`}>
      <h3>{name}</h3>
      {note && <p className="why">{note}</p>}
      <blockquote>
        <p className="ar" lang="ar" dir="rtl">{ayahs.map((a) => a.ar).join(" ۝ ")}</p>
        <p>{ayahs.map((a) => a.en).join(" ")}</p>
      </blockquote>
    </article>
  );
}

export function Questions({ items }: { items: { q: string; a: string }[] }) {
  return <section className="col block">{items.map((i) => <div className="qa" key={i.q}><h2>{i.q}</h2><p>{i.a}</p></div>)}</section>;
}
