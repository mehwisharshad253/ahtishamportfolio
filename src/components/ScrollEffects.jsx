import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Glowing progress bar pinned to the very top of the viewport
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-white via-[#ff9a6c] to-[#ff6b35] shadow-[0_0_12px_rgba(255,107,53,0.75)]"
    />
  );
}

/**
 * Ambient cursor spotlight that softly glides behind cards on dark canvas
 */
export function MouseSpotlight() {
  const [pos, setPos] = useState({ x: -400, y: -400 });

  useEffect(() => {
    const handleMove = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] transition-opacity duration-300"
      style={{
        background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(255, 107, 53, 0.065), transparent 60%)`,
      }}
    />
  );
}

/**
 * Scroll-driven background layers that glide horizontally & vertically
 * so the page feels alive as you scroll down
 */
export function ParallaxBackdrop() {
  const { scrollYProgress } = useScroll();

  const word1X = useTransform(scrollYProgress, [0, 1], ["-6%", "22%"]);
  const word2X = useTransform(scrollYProgress, [0, 1], ["14%", "-24%"]);
  const word3X = useTransform(scrollYProgress, [0, 1], ["-12%", "16%"]);

  const orb1Y = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);
  const orb2Y = useTransform(scrollYProgress, [0, 1], ["10%", "-35%"]);
  const beamRotate = useTransform(scrollYProgress, [0, 1], [-16, 18]);
  const beamY = useTransform(scrollYProgress, [0, 1], ["-15%", "65%"]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Subtle architectural grid */}
      <div className="bg-grid absolute inset-0 opacity-70" />

      {/* Passing warm light beam */}
      <motion.div
        style={{ rotate: beamRotate, y: beamY }}
        className="absolute left-1/4 top-0 h-[340px] w-[110vw] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#ff6b35]/[0.055] to-transparent blur-3xl"
      />

      {/* Parallax depth orbs */}
      <motion.div
        style={{ y: orb1Y }}
        className="absolute -left-32 top-[18%] h-[420px] w-[420px] rounded-full bg-[#ff6b35]/[0.075] blur-[120px]"
      />
      <motion.div
        style={{ y: orb2Y }}
        className="absolute -right-28 bottom-[10%] h-[460px] w-[460px] rounded-full bg-white/[0.04] blur-[130px]"
      />

      {/* Giant outline typography gliding across the viewport on scroll */}
      <motion.div
        style={{ x: word1X }}
        className="text-stroke absolute top-[18%] whitespace-nowrap font-display text-[14vw] font-bold uppercase leading-none tracking-tighter select-none"
      >
        ENGINEERING · SYSTEMS · LONDON
      </motion.div>

      <motion.div
        style={{ x: word2X }}
        className="text-stroke absolute top-[48%] whitespace-nowrap font-display text-[14vw] font-bold uppercase leading-none tracking-tighter select-none"
      >
        FINANCE · AIR EXPRESS · CODE
      </motion.div>

      <motion.div
        style={{ x: word3X }}
        className="text-stroke absolute top-[78%] whitespace-nowrap font-display text-[13vw] font-bold uppercase leading-none tracking-tighter select-none"
      >
        GUJRANWALA → UNITED KINGDOM
      </motion.div>
    </div>
  );
}

/**
 * Sleek infinite scrolling marquee divider ribbon
 */
const marqueeItems = [
  "AHTISHAM UL HASSAN",
  "SOFTWARE ENGINEERING",
  "ACCOUNTING & FINANCE",
  "UNIVERSAL AIR EXPRESS",
  "LONDON · UK",
  "GIFT UNIVERSITY",
  "MANAGEMENT SYSTEMS",
];

export function KineticMarquee() {
  const repeated = [...marqueeItems, ...marqueeItems];
  return (
    <div className="relative z-10 overflow-hidden border-y border-white/10 bg-[#0d0d11]/85 py-4 backdrop-blur-md">
      <div className="animate-marquee flex items-center gap-10">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-10">
            <span className="font-display text-xs font-semibold tracking-[0.26em] text-zinc-200 sm:text-sm">
              {label}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b35] shadow-[0_0_10px_#ff6b35]" />
          </div>
        ))}
      </div>
    </div>
  );
}
