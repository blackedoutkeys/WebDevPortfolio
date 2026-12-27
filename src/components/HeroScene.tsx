import { motion, useAnimate, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { useOneUps } from "../lib/oneUps";
import { Buddy, PixelArrow } from "./Buddy";

/** Stepped hills with the mascot. Pressing the floating key makes him jump and hit it. */
export function HeroScene() {
  const { found, find } = useOneUps();
  const reduced = useReducedMotion();
  const keyRef = useRef<HTMLButtonElement>(null);
  const [buddy, animate] = useAnimate<HTMLDivElement>();
  const [busy, setBusy] = useState(false);

  async function jump() {
    if (busy || !keyRef.current) return;
    setBusy(true);
    const key = keyRef.current;
    if (!reduced) {
      await animate(buddy.current, { y: 6, scaleY: 0.86 }, { duration: 0.1 });
      await animate(buddy.current, { y: -62, scaleY: 1.06 }, { duration: 0.24, ease: "easeOut" });
      void animate(key, { y: [0, -14, 0] }, { duration: 0.28 });
    }
    find("hero", key);
    if (!reduced) {
      await animate(buddy.current, { y: 0, scaleY: 1 }, { duration: 0.24, ease: "easeIn" });
      await animate(buddy.current, { scaleY: [0.88, 1] }, { duration: 0.16 });
    }
    setBusy(false);
  }

  return (
    <div className="relative h-72 overflow-hidden sm:h-80">
      {/* Fixed width and centred, so the hills and mascot line up on every screen. */}
      <svg viewBox="0 0 2800 320" className="absolute bottom-0 left-1/2 h-[320px] w-[2800px] -translate-x-1/2" aria-hidden="true">
        <path fill="#0f3d40" d="M0 210h260v-50h210v-40h230v60h260v-40h220v70h330v-90h180v-50h240v60h220v-40h260v70h390v220H0z" />
        <path fill="#1a5659" d="M0 270h420v-34h260v34h300v-30h190v30h440v-46h170v-44h180v-44h200v64h240v50h400v80H0z" />
        <path fill="#051c1e" d="M0 300h2800v20H0z" />
        <g fill="#ffd23f">
          <path d="M1690 208h8v8h-8zM1870 164h8v8h-8zM2050 120h8v8h-8z" />
        </g>
        <g fill="#a9c9c4" opacity=".55">
          <path d="M1010 40h6v6h-6zM1190 84h5v5h-5zM1580 30h6v6h-6zM1790 58h5v5h-5zM760 62h5v5h-5zM2210 34h6v6h-6zM520 26h6v6h-6z" />
        </g>
      </svg>

      <div className="absolute bottom-[50px] left-1/2 flex w-24 -translate-x-1/2 flex-col items-center">
        <motion.button
          ref={keyRef}
          type="button"
          onClick={jump}
          aria-label="Press the up key"
          className={`mb-12 grid size-14 place-items-center rounded-xl shadow-[0_5px_0_var(--color-deep)] ${
            found.includes("hero") ? "bg-ridge text-sun" : "bg-cream text-night"
          }`}
        >
          <PixelArrow className="size-6" />
        </motion.button>
        <div ref={buddy} className="origin-bottom">
          <Buddy className="h-20 w-16" />
        </div>
      </div>
    </div>
  );
}
