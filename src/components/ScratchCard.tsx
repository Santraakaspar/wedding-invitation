import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Share of the foil that must be scratched away before the rest clears by itself. */
const CLEAR_AT = 0.45;

/** Covers its children with gold foil the guest rubs off with a finger or the mouse. */
export function ScratchCard({
  children,
  label,
  className,
}: {
  children: ReactNode;
  label: string;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const css = getComputedStyle(canvas);
    const gold = css.getPropertyValue("--gold").trim();
    const ink = css.getPropertyValue("--foreground").trim();

    const paint = () => {
      const ratio = window.devicePixelRatio || 1;
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#c9a24b";
      ctx.fillStyle = gold;
      ctx.fillRect(0, 0, width, height);
      const shine = ctx.createLinearGradient(0, 0, width, height);
      shine.addColorStop(0, "rgba(255,255,255,0.05)");
      shine.addColorStop(0.45, "rgba(255,255,255,0.5)");
      shine.addColorStop(0.55, "rgba(255,255,255,0.1)");
      shine.addColorStop(1, "rgba(0,0,0,0.18)");
      ctx.fillStyle = shine;
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      for (let i = 0; i < 90; i++) {
        // fixed pattern, so the foil looks the same every time it is painted
        const x = ((i * 73) % 100) / 100;
        const y = ((i * 37) % 100) / 100;
        ctx.fillRect(x * width, y * height, 1.5, 1.5);
      }
      ctx.fillStyle = "#3a0d14";
      ctx.fillStyle = ink;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `600 15px ${css.fontFamily}`;
      ctx.fillText(label.toUpperCase().split("").join("\u200A"), width / 2, height / 2);
    };
    paint();

    let last: { x: number; y: number } | null = null;
    let moves = 0;

    const point = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      return { x: e.clientX - box.left, y: e.clientY - box.top };
    };
    const scratch = (from: { x: number; y: number }, to: { x: number; y: number }) => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 34;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
    };
    const check = () => {
      const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let clear = 0;
      let total = 0;
      for (let i = 3; i < data.length; i += 64) {
        total++;
        if (data[i] === 0) clear++;
      }
      if (clear / total >= CLEAR_AT) setRevealed(true);
    };
    const down = (e: PointerEvent) => {
      canvas.setPointerCapture(e.pointerId);
      last = point(e);
      scratch(last, last);
    };
    const move = (e: PointerEvent) => {
      if (!last) return;
      const next = point(e);
      scratch(last, next);
      last = next;
      if (++moves % 6 === 0) check();
    };
    const up = () => {
      if (!last) return;
      last = null;
      check();
    };

    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    return () => {
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, [label]);

  return (
    <div className={cn("relative", className)}>
      {children}
      <canvas
        ref={canvasRef}
        role="button"
        tabIndex={revealed ? -1 : 0}
        aria-label={label}
        aria-hidden={revealed}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setRevealed(true);
          }
        }}
        className={cn(
          "absolute inset-0 size-full cursor-pointer touch-none rounded-2xl shadow-md transition-opacity duration-700 motion-reduce:transition-none",
          revealed && "pointer-events-none opacity-0",
        )}
      />
    </div>
  );
}
