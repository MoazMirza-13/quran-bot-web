import Link from "next/link";
import Shell from "@/components/Shell";
import { groups, topic, topics } from "@/data/topics";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/quran", "Quran verses by topic", "What does the Quran say about patience, anxiety, forgiveness, parents, prayer and more? 25 topics with verses in Arabic and English.");

export default function Page() {
  return (
    <Shell path="/quran" name="Quran topics" title="What does the Quran say?"
      lead={`Pick a topic to read what the Quran says about it, with the verses in Arabic and English. There are ${topics.length} to choose from.`}
      cta={["Can’t find your question?", "Ask it in Quran Bot. You get an answer with the verses behind it, and you can listen to each one."]}>
      {groups.map(([name, slugs]) => (
        <section className="col block" key={name}>
          <h2>{name}</h2>
          <ul className="lines">{slugs.map((s) => <li key={s}><Link href={`/quran/${s}`}>What does the Quran say about {topic(s)!.about}?</Link></li>)}</ul>
        </section>
      ))}
    </Shell>
  );
}
