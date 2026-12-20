"use client";

import { CalculationMethod, Coordinates, HighLatitudeRule, Madhab, PrayerTimes, Qibla } from "adhan";
import { useState } from "react";
import { dhikr } from "@/data/content";

type Place = { lat: number; lon: number };

/** Location is read only on tap and never leaves the browser. */
function useLocation() {
  const [place, setPlace] = useState<Place>();
  const [message, setMessage] = useState("");
  const locate = () => {
    if (!navigator.geolocation) return setMessage("This browser can’t share a location.");
    setMessage("Finding your location…");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => { setPlace({ lat: coords.latitude, lon: coords.longitude }); setMessage(""); },
      (e) => setMessage(e.code === 1 ? "Location is blocked. Allow it for this site in your browser settings, then try again." : "We couldn’t find your location. Please try again."),
      { timeout: 15000, maximumAge: 600000 },
    );
  };
  return { place, message, locate };
}

const methods = {
  MuslimWorldLeague: "Muslim World League",
  NorthAmerica: "ISNA (North America)",
  UmmAlQura: "Umm al-Qura, Makkah",
  Karachi: "University of Islamic Sciences, Karachi",
  Egyptian: "Egyptian Authority",
  Turkey: "Diyanet, Turkey",
} as const;

export function TimesTool() {
  const { place, message, locate } = useLocation();
  const [method, setMethod] = useState<keyof typeof methods>("MuslimWorldLeague");
  const [hanafi, setHanafi] = useState(false);

  let rows: [string, Date][] = [];
  let next = "";
  if (place) {
    const at = new Coordinates(place.lat, place.lon);
    const params = CalculationMethod[method]();
    params.madhab = hanafi ? Madhab.Hanafi : Madhab.Shafi;
    params.highLatitudeRule = HighLatitudeRule.recommended(at);
    const t = new PrayerTimes(at, new Date(), params);
    rows = [["Fajr", t.fajr], ["Sunrise", t.sunrise], ["Dhuhr", t.dhuhr], ["Asr", t.asr], ["Maghrib", t.maghrib], ["Isha", t.isha]];
    next = rows.find(([n, d]) => n !== "Sunrise" && d > new Date())?.[0] ?? "";
  }

  return (
    <div className="tool">
      {!place && <button type="button" onClick={locate}>Show today’s prayer times</button>}
      <p className={place ? "" : "small"} role="status">
        {place ? <b>{new Date().toLocaleDateString("en", { weekday: "long", day: "numeric", month: "long" })}</b> : message || "Uses your location. It stays in your browser."}
      </p>
      {place && (
        <>
          <ul className="times">
            {rows.map(([n, d]) => (
              <li key={n} className={n === next ? "next" : n === "Sunrise" ? "sun" : ""}>
                <span>{n}{n === next && " · next"}</span>
                <span>{isNaN(d.getTime()) ? "–" : d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</span>
              </li>
            ))}
          </ul>
          <div className="row" style={{ marginTop: 22 }}>
            <label>Calculation method
              <select value={method} onChange={(e) => setMethod(e.target.value as keyof typeof methods)}>
                {Object.entries(methods).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </label>
            <label>Asr
              <select value={hanafi ? "h" : "s"} onChange={(e) => setHanafi(e.target.value === "h")}>
                <option value="s">Standard (Shafi, Maliki, Hanbali)</option><option value="h">Hanafi</option>
              </select>
            </label>
          </div>
          <p className="small">Times are calculated. If your local mosque publishes different times, follow your mosque.</p>
        </>
      )}
    </div>
  );
}

export function QiblaTool() {
  const { place, message, locate } = useLocation();
  const deg = place && Qibla(new Coordinates(place.lat, place.lon));
  return (
    <div className="tool">
      {deg === undefined ? <button type="button" onClick={locate}>Find my Qibla direction</button> : (
        <svg className="dial" viewBox="0 0 200 200" role="img" aria-label={`Qibla at ${Math.round(deg)} degrees from north`}>
          <circle cx="100" cy="100" r="92" fill="#14153f" stroke="#4a4e8a" strokeWidth="2" />
          {["N", "E", "S", "W"].map((c, i) => {
            const a = (i * Math.PI) / 2;
            return <text key={c} x={100 + 76 * Math.sin(a)} y={106 - 76 * Math.cos(a)} textAnchor="middle" fontSize="16" fontWeight="800" fill={i ? "#cdc9e4" : "#fff"}>{c}</text>;
          })}
          <g transform={`rotate(${deg} 100 100)`}>
            <path d="M100 100V52" stroke="#e8b96a" strokeWidth="5" strokeLinecap="round" /><path d="m100 34 11 20H89Z" fill="#e8b96a" />
          </g>
          <circle cx="100" cy="100" r="7" fill="#fff" />
        </svg>
      )}
      <p className={deg === undefined ? "small" : "angle"} role="status">
        {deg === undefined ? message || "Uses your location. It stays in your browser." : `${Math.round(deg)}° clockwise from north`}
      </p>
      {deg !== undefined && <p className="small mid">Open your phone’s compass, set it to true north if it lets you, and turn until it reads {Math.round(deg)}°.</p>}
    </div>
  );
}

export function TasbihTool() {
  const [which, setWhich] = useState(0);
  const [count, setCount] = useState(0);
  const [rounds, setRounds] = useState(0);
  const d = dhikr[which];
  const tap = () => {
    if (count + 1 < d.target) return setCount(count + 1);
    navigator.vibrate?.(60);
    setCount(0);
    // After a full round, move on: SubhanAllah, Alhamdulillah, Allahu Akbar
    if (which === dhikr.length - 1) setRounds(rounds + 1);
    setWhich((which + 1) % dhikr.length);
  };
  return (
    <div className="tool">
      <div className="row">
        {dhikr.map((x, i) => (
          <button type="button" className="quiet" aria-pressed={i === which} key={x.label} onClick={() => { setWhich(i); setCount(0); }}>{x.label}</button>
        ))}
      </div>
      <p className="ar" lang="ar" dir="rtl">{d.ar}</p>
      <p className="mid">{d.en}</p>
      <button type="button" className="bead-btn" onClick={tap} aria-label={`Count ${d.label}. ${count} of ${d.target}`}>
        <b>{count}</b><span>of {d.target}</span>
      </button>
      <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
        <span>Full sets of 100: {rounds}</span>
        <button type="button" className="quiet" onClick={() => { setWhich(0); setCount(0); setRounds(0); }}>Reset</button>
      </div>
    </div>
  );
}
