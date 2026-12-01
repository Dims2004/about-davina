import { useEffect } from "react";

// Suara klik kertas halus saat hover (Web Audio API).
// Baru aktif setelah pengunjung berinteraksi (aturan autoplay browser).
export default function usePaperClick() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    let ctx = null;
    let unlocked = false;

    const unlock = () => {
      unlocked = true;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === "suspended") ctx.resume();
    };

    const play = () => {
      if (!unlocked || !ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = ctx.currentTime;
      osc.type = "triangle";
      osc.frequency.setValueAtTime(320, t);
      osc.frequency.exponentialRampToValueAtTime(80, t + 0.04);
      gain.gain.setValueAtTime(0.04, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(t + 0.04);
    };

    const onOver = (e) => {
      const el = e.target.closest("a, button, article");
      if (el && !el.contains(e.relatedTarget)) play();
    };

    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    document.addEventListener("mouseover", onOver);

    return () => {
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      if (ctx) ctx.close();
    };
  }, []);
}
