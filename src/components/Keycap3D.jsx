import { motion } from "framer-motion";

const variantClass = {
  cream: "keycap-cream",
  black: "keycap-black",
  purple: "keycap-purple",
  lime: "keycap-lime",
};

export function FloatingKeycap({
  letter,
  variant = "cream",
  size = "h-16 w-16 text-2xl sm:h-20 sm:w-20 sm:text-3xl",
  rotate = 0,
  className = "",
  delay = 0,
  onClick,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ "--key-rot": `${rotate}deg` }}
      className={`animate-float-key ${className}`}
    >
      <button
        type="button"
        onClick={onClick}
        className={`keycap-3d ${variantClass[variant] || "keycap-cream"} ${size}`}
      >
        <span className="-translate-y-1">{letter}</span>
      </button>
    </motion.div>
  );
}

export function KeycapBoard({ row1, row2, onKeyPress }) {
  return (
    <div className="flex flex-col items-center gap-5 sm:gap-7">
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
        {row1.map((k, idx) => (
          <motion.button
            key={`r1-${idx}-${k.letter}`}
            type="button"
            onClick={() => onKeyPress?.(k.letter)}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.55,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`keycap-3d ${variantClass[k.variant] || "keycap-cream"} h-16 w-16 text-2xl sm:h-24 sm:w-24 sm:text-4xl lg:h-28 lg:w-28`}
          >
            <span className="-translate-y-1">{k.letter}</span>
          </motion.button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
        {row2.map((k, idx) => (
          <motion.button
            key={`r2-${idx}-${k.letter}`}
            type="button"
            onClick={() => onKeyPress?.(k.letter)}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.55,
              delay: 0.2 + idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`keycap-3d ${variantClass[k.variant] || "keycap-cream"} h-16 w-16 text-2xl sm:h-24 sm:w-24 sm:text-4xl lg:h-28 lg:w-28`}
          >
            <span className="-translate-y-1">{k.letter}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
