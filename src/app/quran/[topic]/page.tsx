import Link from "next/link";
import { notFound } from "next/navigation";
import Shell, { Questions, Verse } from "@/components/Shell";
import { topic, topics } from "@/data/topics";
import { pageMeta } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => topics.map((t) => ({ topic: t.slug }));

export async function generateMetadata({ params }: PageProps<"/quran/[topic]">) {
  const t = topic((await params).topic);
  if (!t) return {};
  // Whole sentences of the answer, up to the length Google usually shows
  let d = "";
  for (const s of t.answer.split(/(?<=[.?]) /)) if (!d || `${d} ${s}`.length <= 158) d = `${d} ${s}`.trim(); else break;
  const more = ` Read ${t.verses.length} passages in Arabic and English.`;
  if (d.length + more.length <= 165) d += more;
  return pageMeta(`/quran/${t.slug}`, `What does the Quran say about ${t.about}?`, d);
}

export default async function Page({ params }: PageProps<"/quran/[topic]">) {
  const t = topic((await params).topic);
  if (!t) notFound();
  return (
    <Shell path={`/quran/${t.slug}`} name={t.label} parents={[["/quran", "All topics"]]} credit
      title={`What does the Quran say about ${t.about}?`} lead={t.answer}
      cta={["Ask your own question", "Type it in Quran Bot in your own words. Every answer shows the verses it came from, in Arabic and English, with recitation."]}>
      <section className="col block">
        <h2>Verses about {t.about}</h2>
        {t.verses.map(([at, note]) => <Verse key={at} at={at} note={note} />)}
      </section>
      <Questions items={[t.more]} />
      <section className="col block">
        <h2>Read next</h2>
        <ul className="links">
          {t.related.map((s) => <li key={s}><Link href={`/quran/${s}`}>{topic(s)!.label}</Link></li>)}
          <li><Link href="/duas">Duas from the Quran</Link></li>
        </ul>
      </section>
    </Shell>
  );
}
