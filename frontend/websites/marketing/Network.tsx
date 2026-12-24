import { useEffect, useRef } from "react";

export default function Network() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const tau = Math.PI * 2;
    // A trefoil tube sampled along its spine and around each cross section.
    const points: number[][] = [];
    for (let i = 0; i < 320; i++) {
      const t = (tau * i) / 320;
      for (let j = 0; j < 40; j++) {
        const a = (tau * j) / 40 + t * 3;
        const r = 1.48 + 0.65 * Math.cos(3 * t) + 0.43 * Math.cos(a);
        points.push([
          r * Math.cos(2 * t),
          r * Math.sin(2 * t),
          0.94 * Math.sin(3 * t) + 0.43 * Math.sin(a),
          Math.cos(a),
        ]);
      }
    }
    let frame = 0,
      visible = false,
      angle = 0,
      last = 0,
      x = 0,
      y = 0;
    function draw(now: number) {
      if (!ctx) return;
      if (!motion.matches) angle += Math.min(now - last, 50) * 0.000085;
      last = now;
      const size = canvas.width;
      const k = size / 6.1;
      ctx.setTransform(k, 0, 0, k, size / 2, size / 2);
      ctx.clearRect(-4, -4, 8, 8);
      const dark = document.documentElement.dataset.bsTheme === "dark";
      const c = Math.cos(angle + x),
        s = Math.sin(angle + x),
        u = Math.cos(0.48 + y),
        v = Math.sin(0.48 + y);
      const projected = points.map(([a, b, d, l]) => {
        const z = b * v + d * u,
          w = 9 / (9 - z);
        return [
          (a * c - (b * u - d * v) * s) * w,
          (a * s + (b * u - d * v) * c) * w,
          z,
          l,
        ];
      });
      ctx.strokeStyle = dark ? "#82ffcb50" : "#08745444";
      ctx.lineWidth = 0.004;
      ctx.beginPath();
      projected.forEach(([a, b], i) => {
        const next = projected[(i + 40) % points.length];
        ctx.moveTo(a, b);
        ctx.lineTo(next[0], next[1]);
        if (i % 160 < 40 && i % 40 !== 39)
          ctx.lineTo(...(projected[i + 1].slice(0, 2) as [number, number]));
      });
      ctx.stroke();
      const palette = dark
        ? ["#237961", "#32ac87", "#63e1ac", "#c3ffbc"]
        : ["#7dcab1", "#32b08b", "#08785a", "#003c34"];
      for (const [a, b, z, l] of projected) {
        const radius = 0.009 + (z + 2) * 0.003;
        ctx.fillStyle =
          palette[Math.max(0, Math.min(3, Math.floor(2 + z + l * 0.6)))];
        ctx.fillRect(a - radius, b - radius, 2 * radius, 2 * radius);
      }
      if (visible && !motion.matches) frame = requestAnimationFrame(draw);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    }
    const resize = new ResizeObserver(() => {
      canvas.width = canvas.height = Math.min(
        1600,
        canvas.clientWidth * devicePixelRatio,
      );
      refresh();
    });
    resize.observe(canvas);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    view.observe(canvas);
    const theme = new MutationObserver(refresh);
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-bs-theme"],
    });
    function move(e: PointerEvent) {
      if (motion.matches) return;
      const rect = canvas.getBoundingClientRect();
      x = ((e.clientX - rect.left) / rect.width - 0.5) * 0.55;
      y = ((e.clientY - rect.top) / rect.height - 0.5) * 0.55;
    }
    canvas.addEventListener("pointermove", move);
    motion.addEventListener("change", refresh);
    return () => {
      visible = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      theme.disconnect();
      canvas.removeEventListener("pointermove", move);
      motion.removeEventListener("change", refresh);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}
