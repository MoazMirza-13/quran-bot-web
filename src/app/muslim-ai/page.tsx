import Link from "next/link";
import { Phone } from "@/components/Art";
import Shell, { Questions } from "@/components/Shell";
import { topics } from "@/data/topics";
import { pageMeta } from "@/lib/site";
import chat from "@/images/chat-light.webp";

export const metadata = pageMeta("/muslim-ai", "Muslim AI that answers from the Quran", "Ask a question in your own words and get an answer with the Quran verses behind it, in Arabic and English. Free on iPhone and Android, no account needed.");

const faq = [
  { q: "Is it okay to ask AI about Islam?", a: "Use it to find verses and to start learning, not as a final word. AI can make mistakes, so read the verses for yourself. For halal and haram, marriage, inheritance or anything that needs a ruling, ask a qualified scholar." },
  { q: "How is this different from ChatGPT?", a: "A general chatbot can answer about Islam from memory and may quote a verse wrongly. Quran Bot searches the Quran first, writes its answer from the verses it finds, and shows you the stored text of each verse next to it." },
  { q: "Does it use hadith?", a: "No. Answers come from the Quran only. If your question depends on hadith or fiqh, such as the exact steps of a prayer, a scholar or a trusted book is the right place to ask." },
  { q: "Is Muslim AI free?", a: "Yes. You can ask as a guest without an account. Signing in saves your conversations so you can come back to them." },
  { q: "What happens to my questions?", a: "They are sent to Google’s Gemini to write the answer. Guest conversations are not saved by us. Please don’t include private details. The privacy policy explains it in full." },
];

export default function Page() {
  return (
    <Shell path="/muslim-ai" name="Muslim AI" title="Muslim AI that answers from the Quran"
      lead="Ask Quran Bot a question the way you would ask a friend. It finds verses that speak to it, answers in plain English, and shows you each verse so you can check it."
      cta={["Ask your first question", "Download Quran Bot free and start as a guest."]}>
      <section className="col block shot">
        <div>
          <h2>How it works</h2>
          <ol>
            <li><b>You ask.</b> A feeling, a word, a topic or a single ayah.</li>
            <li><b>It searches the Quran.</b> All 6,236 verses, by meaning and not only by matching words.</li>
            <li><b>It answers from what it found.</b> If it finds nothing, it tells you.</li>
            <li><b>You check it.</b> Every verse is there in Arabic and English, and you can listen to it.</li>
          </ol>
        </div>
        <Phone src={chat} alt="A question answered in Quran Bot with a verse in Arabic and English" />
      </section>
      <section className="col block">
        <h2>Things people ask</h2>
        <ul className="lines">
          {["anxiety", "patience", "forgiveness", "parents", "purpose"].map((s) => {
            const t = topics.find((x) => x.slug === s)!;
            return <li key={s}><Link href={`/quran/${s}`}>What does the Quran say about {t.about}?</Link></li>;
          })}
          <li><Link href="/quran">See all {topics.length} topics</Link></li>
        </ul>
      </section>
      <Questions items={faq} />
    </Shell>
  );
}
