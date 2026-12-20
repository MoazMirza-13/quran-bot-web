"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { dhikr } from "@/data/content";
import { dawnScene } from "@/lib/dawn";

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);
const clamp = gsap.utils.clamp;

/**
 * All scroll motion. The page is complete without it: every scene is laid out in its
 * finished state, and the tall sticky versions only switch on with the `motion` class.
 */
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Look elements up here, never inside a callback: GSAP still calls those while it
      // cleans up, after React has already removed the page.
      const root = document.documentElement;
      root.classList.add("motion");

      const lenis = new Lenis({ anchors: true });
      const tick = (t: number) => lenis.raf(t * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const scrub = (trigger: string, extra: ScrollTrigger.Vars = {}): ScrollTrigger.Vars => ({
        trigger, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true, ...extra,
      });

      /* The sun in the nav follows the whole page */
      const arc = $<SVGPathElement>("#arc"), sun = $("#sun"), now = $("#now"), len = arc.getTotalLength();
      const moveSun = ({ progress }: ScrollTrigger) => {
        const p = arc.getPointAtLength(len * progress);
        gsap.set(sun, { attr: { cx: p.x, cy: p.y } });
      };
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: moveSun, onRefresh: moveSun });
      $$("[data-prayer]").forEach((el) =>
        ScrollTrigger.create({
          trigger: el, start: "top 50%", end: "bottom 50%",
          onToggle: (s) => { if (s.isActive) now.textContent = el.dataset.prayer!; },
        }),
      );

      /* Fajr: through the arch */
      const box = $(".archbox");
      const toCentre = () => innerWidth / 2 - (box.offsetLeft + box.offsetWidth / 2);
      const grow = () => Math.max(innerWidth / box.offsetWidth, 1) * 2.6;
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: scrub(".hero") })
        // Never quite 0: a fully hidden layer is thrown away and has to be repainted on the way back
        .to(".copy", { opacity: 0.002, y: -80, duration: 0.22 }, 0)
        .set(".copy", { pointerEvents: "none" }, 0.2)
        .to(box, { x: toCentre, duration: 0.5, ease: "power1.inOut" }, 0)
        .to(".hero .phone", { y: () => innerHeight * (innerWidth > 800 ? 0.16 : -0.02), scale: 0.94, duration: 0.6 }, 0)
        .fromTo(".after", { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.18 }, 0.55)
        .to({}, { duration: 0.15 });
      const scene = dawnScene($(".hero .stage"), box);
      if (scene) {
        root.classList.add("canvas");
        gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: scrub(".hero"), onUpdate: scene.draw })
          .to(scene.state, { slide: 1, duration: 0.5, ease: "power1.inOut" }, 0)
          .to(scene.state, { wall: grow, duration: 0.6, ease: "power2.in" }, 0)
          .set(scene.state, { wall: 1000 }, 0.6)
          .to(scene.state, { dawn: 0, stars: 0, far: 0, duration: 1 }, 0);
      }

      /* Duha: words light up */
      gsap.timeline({ scrollTrigger: scrub(".read") })
        // They start faded in globals.css: a refresh wipes inline start values of words not yet reached
        .to(".ayah .w", { opacity: 1, stagger: 0.5, ease: "none" })
        .to({}, { duration: 1 });
      gsap.fromTo(".tilt", { rotateY: -38, rotateX: 14, rotateZ: 5 }, {
        rotateY: 14, rotateX: -2, rotateZ: -2, ease: "none", scrollTrigger: scrub(".read", { start: "top bottom" }),
      });

      /* Dhuhr: three questions */
      const chats = $$(".chat"), qs = $$<HTMLButtonElement>(".qs button");
      let shown = -1;
      const show = (i: number) => {
        if (i === shown) return;
        shown = i;
        qs.forEach((q, n) => q.classList.toggle("on", n === i));
        chats.forEach((c, n) => {
          const parts = c.querySelectorAll(".bubble, .answer > p, .verse");
          gsap.killTweensOf([c, ...parts]);
          if (n === i) {
            gsap.set(c, { autoAlpha: 1 });
            gsap.fromTo(parts, { autoAlpha: 0, y: 34, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.16, ease: "power3.out" });
          } else gsap.to(c, { autoAlpha: 0, duration: 0.2 });
        });
      };
      const askST = ScrollTrigger.create({
        ...scrub(".ask"), onUpdate: (s) => show(clamp(0, 2, Math.floor(s.progress * 3))),
      });
      show(0);
      const jump = qs.map((q, i) => {
        const go = () => lenis.scrollTo(askST.start + ((askST.end - askST.start) * (i + 0.5)) / 3);
        q.addEventListener("click", go);
        return () => q.removeEventListener("click", go);
      });

      /* Asr: the dial settles on the Kaaba */
      const turn = $("#turn b"), finder = $(".finder"), needle = $<SVGElement>("#dial"), dial = { off: 210 };
      const draw = () => {
        const o = Math.round(dial.off);
        gsap.set(needle, { rotation: -119 + dial.off, svgOrigin: "0 0" });
        turn.textContent = Math.abs(o) < 3 ? "You’re facing the Kaaba" : `Turn ${Math.min(Math.abs(o), 360 - Math.abs(o))}° ${(o > 0 && o <= 180) || o < -180 ? "right" : "left"}`;
        finder.classList.toggle("locked", Math.abs(o) < 3);
      };
      gsap.timeline({ scrollTrigger: scrub(".pray", { start: "top 60%" }), onUpdate: draw })
        .to(dial, { off: -24, duration: 0.6, ease: "power1.inOut" })
        .to(dial, { off: 0, duration: 0.2, ease: "back.out(2)" })
        .to({}, { duration: 0.2 });
      draw();

      /* Sunset */
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".sunset", start: "top bottom", end: "bottom bottom", scrub: true } })
        .fromTo(".disc", { y: "-34vh" }, { y: "42vh" }, 0)
        .fromTo(".big", { y: "30vh" }, { y: "0vh" }, 0)
        .fromTo(".sunset .skyline:nth-of-type(1)", { y: 220 }, { y: 0 }, 0)
        .fromTo(".sunset .skyline:nth-of-type(2)", { y: 90 }, { y: 0 }, 0);

      /* Maghrib: 33, 33, 34 */
      const beads = $$(".bead"), rows = $$(".dhikr"), count = $("#count"), of = $("#of");
      const total = dhikr.reduce((a, d) => a + d.target, 0);
      const tally = (progress: number) => {
        let left = Math.round(clamp(0, 1, progress / 0.94) * total), i = 0;
        while (i < dhikr.length - 1 && left > dhikr[i].target) left -= dhikr[i++].target;
        count.textContent = String(left);
        of.textContent = `of ${dhikr[i].target}`;
        beads.forEach((b, n) => b.classList.toggle("on", n < left));
        rows.forEach((r, n) => r.classList.toggle("on", n === i));
      };
      tally(0);
      ScrollTrigger.create({ ...scrub(".tasbih"), onUpdate: (s) => tally(s.progress) });

      /* Names drift past each other */
      $$(".drift").forEach((row, i) =>
        gsap.fromTo(row, { x: i % 2 ? "-34%" : "2%" }, {
          x: i % 2 ? "2%" : "-34%", ease: "none", scrollTrigger: { trigger: ".names", start: "top bottom", end: "bottom top", scrub: true },
        }),
      );
      gsap.fromTo(".names .phone", { y: 160, rotateX: 26 }, { y: 0, rotateX: 0, ease: "none", scrollTrigger: { trigger: ".names", start: "top bottom", end: "center center", scrub: true } });

      /* Isha: thirty moons */
      const moons = $$(".moons svg"), nights = $("#nights");
      const light = (p: number) => {
        const n = Math.max(1, Math.round(clamp(0, 1, p / 0.9) * 30));
        nights.textContent = String(n);
        moons.forEach((m, i) => m.classList.toggle("on", i < n));
      };
      light(0);
      ScrollTrigger.create({ ...scrub(".streak"), onUpdate: (s) => light(s.progress) });

      gsap.fromTo(".art", { y: 120, scale: 0.9 }, { y: 0, scale: 1, ease: "none", scrollTrigger: { trigger: ".end", start: "top bottom", end: "bottom bottom", scrub: true } });

      ScrollTrigger.refresh();
      document.fonts.ready.then(() => ScrollTrigger.refresh());

      return () => {
        jump.forEach((f) => f());
        gsap.ticker.remove(tick);
        lenis.destroy();
        scene?.destroy();
        root.classList.remove("motion", "canvas");
        chats.forEach((c) => gsap.set([c, ...c.querySelectorAll(".bubble, .answer > p, .verse")], { clearProps: "all" }));
        gsap.set(needle, { clearProps: "all" });
      };
    });

    return () => mm.revert();
  }, []);

  return null;
}
