/**
 * The hero scene on one canvas.
 *
 * As separate DOM/SVG layers, the browser dropped their tiles once they were off screen and could
 * not repaint them in time on a fast scroll back, which showed as blank blocks. A canvas is a
 * single finished texture, so there is nothing to repaint until the scroll position changes.
 *
 * Shapes are read from the server-rendered SVGs, which stay as the picture without motion.
 */
export type Scene = { wall: number; slide: number; dawn: number; stars: number; far: number };

export function dawnScene(stage: HTMLElement, box: HTMLElement) {
  const canvas = document.createElement("canvas");
  canvas.className = "scene";
  canvas.setAttribute("aria-hidden", "true");
  const c = canvas.getContext("2d", { alpha: false }); // opaque: nothing behind it needs painting
  if (!c) return null;

  const paths = (s: string) => [...stage.querySelectorAll(s)].map((p) => new Path2D(p.getAttribute("d")!));
  const [wall, , arch, inner] = paths(".wall svg > path");
  const [far, near] = paths(".skyline path");
  const sparks = paths(".stars path");
  const dots = [...stage.querySelectorAll(".stars circle")].map((e) =>
    ["cx", "cy", "r", "opacity"].map((a) => Number(e.getAttribute(a))),
  );

  const tile = document.createElement("canvas");
  const TILE = 264; // 4x the 66-unit pattern, so it stays sharp as the arch grows
  tile.width = tile.height = TILE;
  const t = tile.getContext("2d")!;
  t.scale(TILE / 44, TILE / 44);
  t.strokeStyle = "rgba(201,184,255,.09)";
  t.strokeRect(12, 12, 20, 20);
  t.translate(22, 22); t.rotate(Math.PI / 4); t.strokeRect(-10, -10, 20, 20); t.rotate(-Math.PI / 4); t.translate(-22, -22);
  t.stroke(new Path2D("M0 0l8 8M44 0l-8 8M0 44l8-8M44 44l-8-8M26 22A4 4 0 1 1 18 22A4 4 0 1 1 26 22"));
  const girih = c.createPattern(tile, "repeat")!;
  girih.setTransform(new DOMMatrix().scale(66 / TILE));

  const state: Scene = { wall: 1, slide: 0, dawn: 42, stars: 1, far: 60 };
  let W = 0, H = 0, dpr = 1, left = 0, top = 0, aw = 0;

  const draw = () => {
    const at = (f: () => void) => { c.save(); f(); c.restore(); };
    c.setTransform(dpr, 0, 0, dpr, 0, 0);

    const sky = c.createLinearGradient(0, 0, 0, H);
    ([[0, "#17154a"], [0.45, "#3d2a91"], [0.72, "#8d5bd0"], [1, "#ffb28c"]] as const).forEach(([o, v]) => sky.addColorStop(o, v));
    c.fillStyle = sky;
    c.fillRect(0, 0, W, H);

    at(() => {
      const k = Math.max(W / 1600, H / 900);
      c.translate((W - 1600 * k) / 2, (H - 900 * k) / 2 - 80 * (1 - state.stars));
      c.scale(k, k);
      c.fillStyle = "#FFE6B8";
      const fade = 0.15 + 0.85 * state.stars;
      for (const [x, y, r, o] of dots) { c.globalAlpha = o * fade; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
      c.globalAlpha = fade;
      sparks.forEach((p) => c.fill(p));
    });

    at(() => {
      const v = Math.max(W, H);
      c.translate(W / 2, H - v * 0.1 + v * 0.8 * (state.dawn / 100));
      c.scale(v * 0.55, v * 0.4);
      const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, "#ffe0b0"); g.addColorStop(0.35, "rgba(255,178,140,.75)"); g.addColorStop(1, "rgba(255,178,140,0)");
      c.fillStyle = g;
      c.fillRect(-1, -1, 2, 2);
    });

    const town = (p: Path2D, share: number, y: number, color: string) => at(() => {
      const k = Math.max(W / 1600, (H * share) / 400);
      c.translate((W - 1600 * k) / 2, H + 1 - 400 * k + y);
      c.scale(k, k);
      c.fillStyle = color;
      c.fill(p);
    });
    town(far, 0.46, state.far, "#5a3aa6");
    town(near, 0.38, 0, "#2c1f6e");

    if (state.wall < 900) at(() => {
      const k = aw / 400, x = left + state.slide * (W / 2 - left - aw / 2);
      const ox = x + aw / 2, oy = top + aw * 0.81;
      c.translate(ox, oy); c.scale(state.wall, state.wall); c.translate(-ox, -oy);
      c.translate(x, top); c.scale(k, k);
      c.fillStyle = "#12123A"; c.fill(wall, "evenodd");
      c.fillStyle = girih; c.fill(wall, "evenodd");
      c.strokeStyle = "#E8B96A"; c.lineWidth = 3; c.stroke(arch);
      c.globalAlpha = 0.5; c.lineWidth = 1.2; c.stroke(inner);
    });
  };

  const measure = () => {
    W = stage.clientWidth; H = stage.clientHeight; dpr = Math.min(devicePixelRatio, 2);
    left = box.offsetLeft; top = box.offsetTop; aw = box.offsetWidth;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    draw();
  };

  stage.prepend(canvas);
  const ro = new ResizeObserver(measure);
  ro.observe(stage);
  canvas.addEventListener("contextrestored", draw);
  measure();

  return { state, draw, destroy: () => { ro.disconnect(); canvas.remove(); } };
}
