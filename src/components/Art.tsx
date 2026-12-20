import Image, { type StaticImageData } from "next/image";

export function Phone({ src, alt, className = "", preload }: { src: StaticImageData; alt: string; className?: string; preload?: boolean }) {
  return (
    <div className={`phone ${className}`}>
      <Image src={src} alt={alt} sizes="(max-width: 800px) 60vw, 360px" preload={preload} placeholder="blur" />
    </div>
  );
}

const round = (n: number) => Math.round(n * 100) / 100;

/** The app's mihrab arch, cut out of a patterned wall. */
export function Wall() {
  const arch = "M0 900V230C0 112 96 52 200 0C304 52 400 112 400 230V900Z";
  const inner = "M12 900V234C12 124 104 66 200 15C296 66 388 124 388 234V900";
  return (
    <svg className="wall" viewBox="0 0 400 900" aria-hidden="true">
      <defs>
        <pattern id="girih" width="66" height="66" patternUnits="userSpaceOnUse" viewBox="0 0 44 44">
          <g fill="none" stroke="#C9B8FF" strokeOpacity=".09">
            <rect x="12" y="12" width="20" height="20" />
            <rect x="12" y="12" width="20" height="20" transform="rotate(45 22 22)" />
            <path d="M0 0l8 8M44 0l-8 8M0 44l8-8M44 44l-8-8" />
            <circle cx="22" cy="22" r="4" />
          </g>
        </pattern>
      </defs>
      <path d={`M-2600-1600H3000V2600H-2600Z${arch}`} fill="#12123A" fillRule="evenodd" />
      <path d={`M-2600-1600H3000V2600H-2600Z${arch}`} fill="url(#girih)" fillRule="evenodd" />
      <path d={arch} fill="none" stroke="#E8B96A" strokeWidth="3" />
      <path d={inner} fill="none" stroke="#E8B96A" strokeOpacity=".5" strokeWidth="1.2" />
    </svg>
  );
}

/** Mosque skyline, 1600 wide. Two silhouettes so they can move at different speeds. */
export function Skyline({ far, className = "" }: { far?: boolean; className?: string }) {
  const dome = (x: number, w: number, h: number, y: number) =>
    `M${x - w} 400V${y}C${x - w * 1.12} ${y - h * 0.5} ${x - w * 0.42} ${y - h * 0.74} ${x} ${y - h}C${x + w * 0.42} ${y - h * 0.74} ${x + w * 1.12} ${y - h * 0.5} ${x + w} ${y}V400Z`;
  const minaret = (x: number, y: number, w = 9) =>
    `M${x - w} 400V${y + 40}h${-w * 0.5}v-9h${w * 0.5}V${y + 4}L${x} ${y - 34}L${x + w} ${y + 4}V${y + 31}h${w * 0.5}v9h${-w * 0.5}V400Z`;
  const d = far
    ? [dome(250, 60, 78, 290), dome(390, 34, 44, 320), minaret(150, 190, 7), minaret(470, 220, 7), dome(1130, 78, 100, 280), dome(1270, 38, 50, 318), minaret(1010, 170, 7), minaret(1360, 200, 7), dome(760, 44, 56, 322), "M0 400V338H1600V400Z"]
    : [dome(800, 128, 165, 270), dome(618, 52, 66, 312), dome(982, 52, 66, 312), minaret(500, 130), minaret(1100, 130), dome(90, 70, 84, 336), dome(1500, 80, 92, 332), minaret(230, 250, 7), minaret(1330, 240, 7), "M0 400V352H1600V400Z"];
  return (
    <svg className={`skyline ${className}`} viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d={d.join("")} fill="currentColor" />
    </svg>
  );
}

/** Seeded, so the server and browser draw the same sky. */
function scatter(n: number, seed: number) {
  let s = seed;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: n }, () => ({ x: round(r() * 1600), y: round(r() * 900), z: round(0.8 + r() * 1.4), o: round(0.35 + r() * 0.6) }));
}

export function Stars({ n = 60, seed = 7 }: { n?: number; seed?: number }) {
  return (
    <svg className="stars" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {scatter(n, seed).map(({ x, y, z, o }, i) =>
        i % 9 ? (
          <circle key={i} cx={x} cy={y} r={z} fill="#FFE6B8" opacity={o} />
        ) : (
          <path key={i} className="twinkle" style={{ animationDelay: `${i % 5}s` }} fill="#FFE6B8" d={`M${x} ${round(y - 8)}l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z`} />
        ),
      )}
    </svg>
  );
}

/** A moon lit by `p` (0 = new, 1 = full). */
export function Moon({ p, waning }: { p: number; waning?: boolean }) {
  const rx = round(Math.abs(1 - 2 * p) * 16);
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="16" fill="#23265A" />
      <path className="lit" transform={waning ? "matrix(-1 0 0 1 40 0)" : undefined} fill="#F3CD85" d={`M20 4A16 16 0 0 1 20 36A${rx} 16 0 0 ${p > 0.5 ? 1 : 0} 20 4Z`} />
    </svg>
  );
}

export function Compass() {
  return (
    <svg className="compass" viewBox="-250 -250 500 500" role="img" aria-label="Qibla compass turning until it faces the Kaaba">
      <circle r="240" fill="#14153F" />
      <circle r="240" fill="none" stroke="#E8B96A" strokeWidth="3" />
      <circle r="228" fill="none" stroke="#E8B96A" strokeOpacity=".4" />
      <g id="dial">
        {Array.from({ length: 72 }, (_, i) => (
          <path key={i} d={`M0-${i % 6 ? 208 : 198}V-216`} transform={`rotate(${i * 5})`} stroke="#fff" strokeOpacity={i % 6 ? 0.35 : 0.9} strokeWidth={i % 6 ? 1.5 : 3} />
        ))}
        {["N", "E", "S", "W"].map((c, i) => (
          <text key={c} transform={`rotate(${i * 90})`} y="-164" textAnchor="middle" fontSize="28" fontWeight="800" fill={i ? "#fff" : "#FF8A8A"}>{c}</text>
        ))}
        <g transform="rotate(119)">
          <path d="M0 20V-96" stroke="#B28BFF" strokeWidth="5" strokeLinecap="round" />
          <circle id="halo" cy="-128" r="46" fill="#E8B96A" opacity=".16" />
          <g transform="translate(0 -128)">
            <path d="M-24-22H24V24H-24Z" fill="#07081C" stroke="#E8B96A" strokeWidth="1.5" />
            <path d="M-24-10H24V-3H-24Z" fill="#E8B96A" />
            <path d="M5 4H15V24H5Z" fill="#E8B96A" opacity=".85" />
          </g>
        </g>
        <circle r="9" fill="#B28BFF" />
      </g>
      <path d="M-13-250H13L0-222Z" fill="#fff" />
    </svg>
  );
}

const apple = "M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.8-3-.8c-1.6 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.2.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.8-2.2c.9-1.3 1.2-2.5 1.2-2.6 0 0-2.4-.9-2.4-3.8ZM14.1 5.800c.6-.8 1-1.8.9-2.8-.9 0-2 .6-2.600 1.300-.6.7-1.100 1.700-.9 2.700 1 .1 2-.5 2.600-1.200Z";

export function StoreButtons({ appStoreUrl, playUrl }: { appStoreUrl: string; playUrl: string }) {
  return (
    <div className="stores">
      <a href={appStoreUrl} className="store">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={apple} /></svg>
        <span>App Store<small>for iPhone</small></span>
      </a>
      <a href={playUrl} className="store">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#2BC5F4" d="M4 2.600v18.800L13.400 12Z" /><path fill="#36D67C" d="M4 2.600 13.400 12l3-3Z" />
          <path fill="#FF5A65" d="M4 21.400 13.400 12l3 3Z" /><path fill="#FFC83D" d="m16.400 9 4.600 3-4.600 3-3-3Z" />
        </svg>
        <span>Google Play<small>for Android</small></span>
      </a>
    </div>
  );
}
