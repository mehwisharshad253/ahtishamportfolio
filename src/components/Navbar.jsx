import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Equal } from "lucide-react";
import { profile } from "../data/portfolioData";

const navLinks = [
  { num: "01", label: "Hero", href: "#hero" },
  { num: "02", label: "Name Keys", href: "#name" },
  { num: "03", label: "About", href: "#about" },
  { num: "04", label: "What I Do", href: "#craft" },
  { num: "05", label: "Journey", href: "#path" },
  { num: "06", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          {/* Top-left square monogram badge */}
          <a
            href="#hero"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-950 font-display text-xs font-bold tracking-wider text-white shadow-lg shadow-black/20 transition hover:scale-105"
          >
            AH
          </a>

          {/* Centered name */}
          <a
            href="#hero"
            className="font-display text-sm font-semibold tracking-tight transition hover:opacity-75"
            style={{ color: "var(--ink)" }}
          >
            {profile.name}
          </a>

          {/* Top-right MENU pill */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="studio-surface flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-widest transition hover:scale-[1.03]"
            style={{ color: "var(--ink)" }}
            aria-label="Toggle menu"
          >
            <span>{open ? "CLOSE" : "MENU"}</span>
            {open ? <X className="h-3.5 w-3.5" /> : <Equal className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Clean Studio Menu Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-50 mx-auto max-w-md rounded-3xl p-6 shadow-2xl sm:left-auto sm:right-8"
            style={{
              backgroundColor: "var(--surface-strong)",
              border: "1px solid var(--border)",
            }}
          >
            <div className="space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between rounded-2xl px-4 py-3 transition hover:bg-purple-500/10"
                >
                  <span
                    className="font-display text-xl font-bold tracking-tight"
                    style={{ color: "var(--ink)" }}
                  >
                    {link.label}
                  </span>
                  <span
                    className="font-mono text-xs group-hover:text-purple-600"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {link.num}
                  </span>
                </a>
              ))}
            </div>
            <div
              className="mt-4 border-t pt-4 text-xs"
              style={{ borderColor: "var(--border)", color: "var(--ink-muted)" }}
            >
              {profile.company} · {profile.location}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
