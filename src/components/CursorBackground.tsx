import { useEffect, useRef } from "react";
import gsap from "gsap";

type Dot = { x: number; y: number; vx: number; vy: number };

/** Particles that drift, link to the cursor, and burst away on click. */
export default function CursorBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -999, y: -999 };
    let dots: Dot[] = [];
    let ripples: { x: number; y: number; r: number }[] = [];
    let frame = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(110, Math.floor(window.innerWidth / 14));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
      }));
    };

    const xTo = gsap.quickTo(glowRef.current, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(glowRef.current, "y", { duration: 0.6, ease: "power3" });

    const move = (e: PointerEvent) => {
      mouse.x = e.clientX; mouse.y = e.clientY;
      xTo(e.clientX); yTo(e.clientY);
    };
    const click = (e: PointerEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 0 });
      for (const d of dots) {
        const dx = d.x - e.clientX, dy = d.y - e.clientY;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 200) { d.vx += (dx / dist) * 6; d.vy += (dy / dist) * 6; }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = ctx.strokeStyle = "#2fbf5b";
      for (const d of dots) {
        d.x = (d.x + d.vx + canvas.width) % canvas.width;
        d.y = (d.y + d.vy + canvas.height) % canvas.height;
        if (Math.hypot(d.vx, d.vy) > 0.6) { d.vx *= 0.95; d.vy *= 0.95; }
        ctx.globalAlpha = 0.6;
        ctx.beginPath(); ctx.arc(d.x, d.y, 2, 0, Math.PI * 2); ctx.fill();
        const dist = Math.hypot(d.x - mouse.x, d.y - mouse.y);
        if (dist < 160) {
          ctx.globalAlpha = 1 - dist / 160;
          ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      ripples = ripples.filter((p) => p.r < 160);
      for (const p of ripples) {
        p.r += 5;
        ctx.globalAlpha = Math.max(0, 1 - p.r / 160);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.stroke();
      }
      if (!still) frame = requestAnimationFrame(draw);
    };

    resize(); draw();
    window.addEventListener("resize", resize);
    if (!still) {
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerdown", click);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", click);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div ref={glowRef} className="absolute -left-48 -top-48 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
