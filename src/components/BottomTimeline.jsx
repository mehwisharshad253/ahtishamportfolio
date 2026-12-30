import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "hero", label: "HERO" },
  { id: "name", label: "NAME" },
  { id: "about", label: "ABOUT" },
  { id: "craft", label: "CRAFT" },
  { id: "path", label: "PATH" },
  { id: "contact", label: "CONTACT" },
];

export default function BottomTimeline({ theme, setTheme }) {
  const [seconds, setSeconds] = useState(0);
  const [activeId, setActiveId] = useState("hero");
  const [progress, setProgress] = useState(0);

  // Live session timer (00:00:00)
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  // Scroll progress & active section tracker
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0);

      let current = "hero";
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= window.innerHeight * 0.42) {
            current = sec.id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const formatTime = (total) => {
    const hrs = String(Math.floor(total / 3600)).padStart(2, "0");
    const mins = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
    const secs = String(total % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  const activeIdx = SECTIONS.findIndex((s) => s.id === activeId);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t px-4 py-2.5 backdrop-blur-xl transition-colors sm:px-6"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        {/* Timer + active index */}
        <div className="hidden min-w-[92px] leading-tight sm:block">
          <p className="font-mono text-[11px] font-semibold tabular-nums tracking-wider">
            {formatTime(seconds)}
          </p>
          <p
            className="font-mono text-[9px] uppercase tracking-widest"
            style={{ color: "var(--ink-muted)" }}
          >
            {String(activeIdx + 1).padStart(2, "0")} {activeId}
          </p>
        </div>

        {/* Section Progress Rail */}
        <div className="relative flex flex-1 items-center justify-between max-w-2xl mx-auto">
          <div
            className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2"
            style={{ backgroundColor: "var(--border)" }}
          />
          <div
            className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 transition-all duration-150"
            style={{
              width: `${progress * 100}%`,
              backgroundColor: "var(--purple)",
            }}
          />
          {SECTIONS.map((sec) => {
            const isActive = sec.id === activeId;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="group relative z-10 flex flex-col items-center gap-1"
              >
                <span
                  className="font-mono text-[9px] tracking-widest transition-colors hidden sm:block"
                  style={{
                    color: isActive ? "var(--ink)" : "var(--ink-muted)",
                    fontWeight: isActive ? 700 : 400,
                  }}
                >
                  {sec.label}
                </span>
                <span
                  className={`h-2.5 w-2.5 rotate-45 border transition-all duration-200 ${
                    isActive ? "scale-125" : "scale-90 opacity-60 group-hover:opacity-100"
                  }`}
                  style={{
                    backgroundColor: isActive ? "var(--purple)" : "var(--surface-strong)",
                    borderColor: isActive ? "var(--purple)" : "var(--ink-muted)",
                  }}
                />
              </a>
            );
          })}
        </div>

        {/* DAY · DUSK · NIGHT Theme Switcher */}
        <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider">
          {["day", "dusk", "night"].map((mode, idx) => {
            const active = theme === mode;
            return (
              <span key={mode} className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setTheme(mode)}
                  className="uppercase transition-all"
                  style={{
                    color: active ? "var(--ink)" : "var(--ink-muted)",
                    fontWeight: active ? 700 : 400,
                    textDecoration: active ? "underline" : "none",
                    textUnderlineOffset: "4px",
                  }}
                >
                  {mode}
                </button>
                {idx < 2 && (
                  <span style={{ color: "var(--ink-muted)" }}>·</span>
                )}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
