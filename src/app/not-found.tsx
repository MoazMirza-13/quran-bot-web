import Link from "next/link";
import Shell from "@/components/Shell";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Shell path="/" name="Not found" title="This page isn’t here" lead="The address may have changed. One of these may help."
      cta={["Looking for the app?", "Quran Bot is free for iPhone and Android."]}>
      <ul className="col links"><li><Link href="/quran">Quran topics</Link></li><li><Link href="/prayer-times">Prayer times</Link></li><li><Link href="/duas">Duas</Link></li><li><Link href="/">Home page</Link></li></ul>
    </Shell>
  );
}
