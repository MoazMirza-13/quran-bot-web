import Image from "next/image";
import Link from "next/link";
import { contactEmail, pageMeta, siteUrl } from "@/lib/site";
import logo from "@/images/logo.webp";
import "./privacy.css";

/* Describes what the app and backend really do. Change it, and the date, whenever that changes. */
const updated = "20 December 2026";
const description = "What information Quran Bot uses, why, who handles it, and how to delete your account and data.";

export const metadata = pageMeta("/privacy", "Privacy policy", description);

const sections = [
  ["what", "What we collect"],
  ["phone", "What stays on your phone"],
  ["ai", "Questions and AI"],
  ["who", "Who handles data"],
  ["keep", "How long we keep it"],
  ["delete", "Delete your account"],
  ["rights", "Your choices and rights"],
  ["more", "Children, security and changes"],
  ["contact", "Contact"],
];

export default function Privacy() {
  const mail = <a href={`mailto:${contactEmail}`}>{contactEmail}</a>;
  return (
    <div className="policy">
      <header>
        <Link href="/" className="brand"><Image src={logo} alt="" width={34} height={34} />Quran Bot</Link>
      </header>
      <main>
        <h1>Privacy policy</h1>
        <p className="date">Last updated {updated}</p>
        <p className="sum">
          You can use Quran Bot without an account. Your location stays on your phone. We show no ads, use no tracking
          tools, and never sell your data.
        </p>
        <p>
          This policy covers the Quran Bot app for iPhone and Android and the website at {siteUrl.replace(/^https?:\/\//, "")}.
          Quran Bot is run by Moaz Mirza, a developer in Pakistan (“we” and “us” below).
        </p>
        <nav aria-label="On this page">
          {sections.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}
        </nav>

        <h2 id="what">What we collect</h2>
        <h3>If you use the app as a guest</h3>
        <p>
          When you ask a question, we receive the question and the recent messages in that conversation so we can answer
          it. We don’t save guest conversations. We use your IP address for a short time to limit how many requests can be
          made each minute.
        </p>
        <h3>If you sign in</h3>
        <p>Signing in with Google or Apple is optional. If you do, we store:</p>
        <ul>
          <li><b>Account details:</b> your name, email address and profile photo, where Google or Apple provides them. If you use Apple’s Hide My Email, we only see the private address.</li>
          <li><b>About you:</b> your age, gender and custom instructions, only if you add them in Settings.</li>
          <li><b>Conversations:</b> your questions, the answers and the verses shown.</li>
          <li><b>Favorites:</b> the ayahs you save.</li>
          <li><b>Streaks:</b> the days you read the Quran or completed tasbih, and which prayers you marked.</li>
        </ul>
        <p>
          We use this to run the app: to show your history and favorites, keep your streaks and personalize answers. We
          don’t use it for advertising.
        </p>
        <p>
          Your questions, prayers and reading can reveal your religious beliefs. Using these features while signed in is
          your choice, and you can delete this data at any time.
        </p>
        <h3>When you visit this website</h3>
        <p>
          The site sets no cookies and doesn’t ask for personal details. Our hosting provider processes basic technical data, such as your IP
          address and browser type, to deliver the pages and keep them secure.
        </p>
        <p>
          The prayer times and Qibla pages ask for your location only when you tap the button. The calculation happens in
          your browser, and we never receive or store your location.
        </p>

        <h2 id="phone">What stays on your phone</h2>
        <ul>
          <li><b>Location:</b> if you allow it, the app uses your location to work out prayer times and the Qibla. The calculation happens on your phone, and we never receive your location. To show the name of your area, the app uses your phone’s own location service, provided by Apple or Google.</li>
          <li><b>Compass:</b> used only to point to the Qibla.</li>
          <li><b>Notifications:</b> prayer alerts and reminders are scheduled by your phone.</li>
          <li><b>App data:</b> your last-read place, alert choices, reciter, theme and downloaded Quran text. Guest streaks also stay on your phone.</li>
        </ul>

        <h2 id="ai">Questions and AI</h2>
        <p>
          Answers are generated with Google’s Gemini. To answer you, we send Google your question and recent messages. If
          you’re signed in, we also send your name, age, gender and custom instructions if you’ve provided them. We don’t
          send your email address or location.
        </p>
        <p>
          Google handles this under its <a href="https://ai.google.dev/gemini-api/terms">Gemini API terms</a>, which may
          allow it to review content and use it to improve its services. <b>Please don’t include private or sensitive
          details in your questions.</b>
        </p>
        <p>AI can make mistakes. Check the verses shown, and ask a qualified scholar for religious rulings.</p>

        <h2 id="who">Who handles data</h2>
        <p>We don’t sell your data or share it with advertisers. These services help us run Quran Bot:</p>
        <dl>
          <div><dt>Supabase</dt><dd>Stores accounts, conversations, favorites and streaks</dd></div>
          <div><dt>Vercel</dt><dd>Hosts this website and the service that answers questions</dd></div>
          <div><dt>Google Gemini</dt><dd>Generates answers</dd></div>
          <div><dt>Google and Apple</dt><dd>Sign-in, if you choose it</dd></div>
          <div><dt>EveryAyah</dt><dd>Streams Quran recitation</dd></div>
          <div><dt>Esmaul Husna</dt><dd>Streams audio for the 99 Names</dd></div>
        </dl>
        <p>
          When audio plays, your phone connects directly to the audio service, which can see your IP address. These
          services may process data outside your country. We may also share data if the law requires it.
        </p>

        <h2 id="keep">How long we keep it</h2>
        <p>
          We keep account data until you delete it or delete your account. You can remove single conversations and
          favorites in the app. Our service providers may keep technical logs and backups for a limited time under their
          own policies.
        </p>

        <h2 id="delete">Delete your account</h2>
        <p><b>In the app:</b> open Settings, choose Delete account and confirm.</p>
        <p>
          <b>Without the app:</b> email {mail} from the address linked to your account, with the subject “Delete my
          account”. We may ask you to confirm the account is yours, and we’ll delete it within 30 days.
        </p>
        <p>
          This permanently deletes your profile, conversations, favorites and streaks. It can’t be undone. Data kept only
          on your phone is removed when you uninstall the app.
        </p>

        <h2 id="rights">Your choices and rights</h2>
        <ul>
          <li>Use the app as a guest.</li>
          <li>Turn location and notifications on or off in your phone’s settings.</li>
          <li>Change or clear your age, gender and custom instructions in Settings.</li>
          <li>Ask us for a copy of your data, or ask us to correct or delete it.</li>
        </ul>
        <p>
          Depending on where you live, you may have other rights, such as objecting to how your data is used or
          complaining to your local data protection authority. Email us and we’ll help.
        </p>

        <h2 id="more">Children, security and changes</h2>
        <p>
          <b>Children:</b> accounts are not meant for children under 13, or under the age your country requires for giving
          consent. If you think a child has given us personal data, email us and we’ll delete it.
        </p>
        <p>
          <b>Security:</b> data is encrypted while it travels between the app and our services, and database rules limit
          each account to its own data. No system is completely secure, so we can’t promise absolute security.
        </p>
        <p>
          <b>Changes:</b> if we change this policy, we’ll update this page and its date. We’ll tell you in the app if a
          change is important.
        </p>

        <h2 id="contact">Contact</h2>
        <p>Questions or requests about your privacy: {mail}</p>
      </main>
    </div>
  );
}
