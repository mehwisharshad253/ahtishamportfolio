import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  Calculator,
  CheckCircle2,
  Code2,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Plane,
  Send,
} from "lucide-react";
import Navbar from "./components/Navbar";
import BottomTimeline from "./components/BottomTimeline";
import { FloatingKeycap, KeycapBoard } from "./components/Keycap3D";
import ahtishamHero from "./assets/ahtisham-hero.jpg";
import ahtishamDesk from "./assets/ahtisham-desk.jpg";
import ahtishamStanding from "./assets/ahtisham-standing.jpg";
import { journey, profile } from "./data/portfolioData";

const keyRow1 = [
  { letter: "A", variant: "purple" },
  { letter: "H", variant: "cream" },
  { letter: "T", variant: "cream" },
  { letter: "I", variant: "cream" },
];

const keyRow2 = [
  { letter: "S", variant: "black" },
  { letter: "H", variant: "cream" },
  { letter: "A", variant: "cream" },
  { letter: "M", variant: "lime" },
];

const keyMeaning = {
  A: "Accounting & Accuracy",
  H: "High-trust Systems",
  T: "Technical Architecture",
  I: "International (PK → UK)",
  S: "Software Engineering",
  M: "Management Systems",
};

const crafts = [
  {
    icon: Code2,
    title: "Software Engineering",
    detail: "BSc (GIFT University) & MSc (London). Clean logic, databases, and scalable system thinking.",
    color: "bg-[#7c3aed] text-white",
  },
  {
    icon: Calculator,
    title: "Accounting & Finance",
    detail: "Invoices, ledgers, reconciliations, and accurate reporting keeping London operations balanced.",
    color: "bg-zinc-950 text-white",
  },
  {
    icon: Layers,
    title: "Management Systems",
    detail: "Optimizing internal workflows and air-express cargo tracking at Universal Air Express.",
    color: "bg-[#a3e635] text-zinc-950",
  },
];

export default function App() {
  const [theme, setTheme] = useState("day");
  const [pressedKey, setPressedKey] = useState(null);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const { scrollYProgress } = useScroll();
  const keyFloatLeftY = useTransform(scrollYProgress, [0, 0.3], [0, -90]);
  const keyFloatRightY = useTransform(scrollYProgress, [0, 0.3], [0, 80]);
  const iconLeftX = useTransform(scrollYProgress, [0.4, 0.8], [-40, 20]);
  const iconRightX = useTransform(scrollYProgress, [0.4, 0.8], [40, -20]);

  const handleKeyPress = (letter) => {
    setPressedKey({ letter, note: keyMeaning[letter] || "Builder" });
    setTimeout(() => {
      setPressedKey((curr) => (curr?.letter === letter ? null : curr));
    }, 2200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    setSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <div className="relative min-h-screen pb-16">
      <Navbar />

      <main className="relative z-10">
        {/* ================= 01. HERO (Ahtisham on Giant Purple Keycap) ================= */}
        <section
          id="hero"
          className="relative flex min-h-screen flex-col justify-between overflow-hidden px-4 pb-20 pt-24 sm:px-8"
        >
          {/* Floating 3D Keycaps with scroll parallax */}
          <motion.div
            style={{ y: keyFloatLeftY }}
            className="pointer-events-none absolute left-[6%] top-[24%] z-10 hidden md:block"
          >
            <FloatingKeycap
              letter="U"
              variant="cream"
              rotate={-14}
              size="h-16 w-16 text-2xl"
              delay={0.2}
            />
          </motion.div>

          <motion.div
            style={{ y: keyFloatLeftY }}
            className="pointer-events-none absolute left-[16%] top-[36%] z-10 hidden lg:block"
          >
            <FloatingKeycap
              letter="A"
              variant="black"
              rotate={8}
              size="h-24 w-24 text-4xl"
              delay={0.3}
            />
          </motion.div>

          <motion.div
            style={{ y: keyFloatRightY }}
            className="pointer-events-none absolute right-[8%] top-[30%] z-10 hidden md:block"
          >
            <FloatingKeycap
              letter="E"
              variant="cream"
              rotate={12}
              size="h-20 w-20 text-3xl"
              delay={0.25}
            />
          </motion.div>

          <motion.div
            style={{ y: keyFloatRightY }}
            className="pointer-events-none absolute bottom-[26%] right-[16%] z-10 hidden lg:block"
          >
            <FloatingKeycap
              letter="H"
              variant="lime"
              rotate={-10}
              size="h-16 w-16 text-2xl"
              delay={0.4}
            />
          </motion.div>

          {/* Centerpiece: Ahtisham 3D Character seated on giant purple keycap */}
          <div className="relative z-20 mx-auto mt-2 flex flex-1 items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex w-full max-w-[460px] items-center justify-center sm:max-w-[520px]"
            >
              <img
                src={ahtishamHero}
                alt="Ahtisham Ul Hassan sitting on a giant purple 3D keycap"
                className="render-blend w-full object-contain"
              />
            </motion.div>
          </div>

          {/* Bottom Split Editorial Copy (matches reference Hero) */}
          <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="font-display text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-[4.6rem]"
              style={{ color: "var(--ink)" }}
            >
              I build the
              <br />
              whole system.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25 }}
              className="max-w-sm"
            >
              <p
                className="text-sm leading-relaxed sm:text-[15px]"
                style={{ color: "var(--ink-muted)" }}
              >
                Software Engineer (BSc GIFT Univ. &amp; MSc London). Currently
                managing accounting &amp; operations systems at{" "}
                <strong style={{ color: "var(--ink)" }}>
                  {profile.company}
                </strong>
                , London.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#path"
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-xs font-semibold text-white shadow-lg transition hover:scale-[1.03] hover:bg-purple-700"
                >
                  See journey
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#contact"
                  className="studio-surface inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold transition hover:scale-[1.03]"
                  style={{ color: "var(--ink)" }}
                >
                  Get in touch
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= 02. INTERACTIVE 3D KEYCAP NAME BOARD ================= */}
        <section
          id="name"
          className="relative flex min-h-[85vh] flex-col items-center justify-center px-4 py-24 sm:px-8"
        >
          <div className="mx-auto w-full max-w-5xl text-center">
            <KeycapBoard
              row1={keyRow1}
              row2={keyRow2}
              onKeyPress={handleKeyPress}
            />

            <div className="mt-10 min-h-[28px]">
              {pressedKey ? (
                <motion.p
                  key={pressedKey.letter}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-4 py-1.5 font-mono text-xs font-medium text-white shadow-lg"
                >
                  <span className="font-bold">{pressedKey.letter}</span> →{" "}
                  {pressedKey.note}
                </motion.p>
              ) : (
                <p
                  className="font-mono text-[11px] uppercase tracking-[0.22em]"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Tap any 3D key above
                </p>
              )}
            </div>

            <div className="mt-8">
              <p
                className="font-mono text-[11px] uppercase tracking-[0.28em]"
                style={{ color: "var(--ink-muted)" }}
              >
                {profile.name}
              </p>
              <h2
                className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: "var(--ink)" }}
              >
                Software Engineer · Accountant · Management Systems
              </h2>
            </div>
          </div>
        </section>

        {/* ================= 03. ABOUT (Ahtisham 3D Desk Scene) ================= */}
        <section
          id="about"
          className="relative mx-auto max-w-7xl px-4 py-24 sm:px-8"
        >
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left: Ahtisham at his dual-screen code + finance desk */}
            <motion.div
              initial={{ opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <img
                src={ahtishamDesk}
                alt="Ahtisham Ul Hassan working at his desk with code and finance dashboards"
                className="render-blend mx-auto w-full max-w-2xl object-contain"
              />
            </motion.div>

            {/* Right: Bold Editorial About Copy */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <p
                className="font-mono text-[11px] uppercase tracking-[0.24em]"
                style={{ color: "var(--ink-muted)" }}
              >
                ( ABOUT )
              </p>
              <h2
                className="mt-4 font-display text-3xl font-bold leading-[1.06] tracking-tight sm:text-4xl lg:text-5xl"
                style={{ color: "var(--ink)" }}
              >
                From software architecture to every balanced ledger.
              </h2>
              <p
                className="mt-5 text-sm leading-relaxed sm:text-base"
                style={{ color: "var(--ink-muted)" }}
              >
                I hold a <strong style={{ color: "var(--ink)" }}>BSc in Software Engineering</strong>{" "}
                from <strong style={{ color: "var(--ink)" }}>GIFT University, Gujranwala</strong>{" "}
                and completed my{" "}
                <strong style={{ color: "var(--ink)" }}>MSc in Software Engineering in London</strong>.
              </p>
              <p
                className="mt-4 text-sm leading-relaxed sm:text-base"
                style={{ color: "var(--ink-muted)" }}
              >
                Today I work at{" "}
                <strong style={{ color: "var(--ink)" }}>Universal Air Express</strong>{" "}
                in London as an Accountant &amp; Management Systems Employee — combining
                engineering precision with accurate finance and smooth logistics operations.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="studio-surface inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium">
                  <MapPin className="h-3.5 w-3.5 text-purple-600" />
                  London, UK
                </span>
                <span className="studio-surface inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium">
                  <Plane className="h-3.5 w-3.5 text-purple-600" />
                  Universal Air Express
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= 04. WHAT I DO (Ahtisham Standing Over Big Type) ================= */}
        <section
          id="craft"
          className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-24 sm:px-8"
        >
          <p
            className="mb-8 font-mono text-[11px] uppercase tracking-[0.24em]"
            style={{ color: "var(--ink-muted)" }}
          >
            ( WHAT I DO )
          </p>

          <div className="relative mx-auto flex w-full max-w-6xl items-center justify-center">
            {/* Giant Bold Background Headline */}
            <h2
              className="pointer-events-none select-none text-center font-display text-[13vw] font-bold leading-[0.9] tracking-[-0.05em] sm:text-[9.5vw] lg:text-[8.2rem]"
              style={{ color: "var(--ink)" }}
            >
              Three crafts,
              <br />
              one workflow.
            </h2>

            {/* Floating 3D Icon Badges reacting to scroll */}
            <motion.div
              style={{ x: iconLeftX }}
              className="absolute left-[10%] top-[28%] z-20 hidden rounded-2xl bg-[#7c3aed] p-4 text-white shadow-2xl shadow-purple-600/35 md:block"
            >
              <Code2 className="h-7 w-7" />
            </motion.div>

            <motion.div
              style={{ x: iconRightX }}
              className="absolute right-[10%] bottom-[26%] z-20 hidden rounded-2xl bg-[#a3e635] p-4 text-zinc-950 shadow-2xl shadow-lime-500/30 md:block"
            >
              <Calculator className="h-7 w-7" />
            </motion.div>

            {/* Full-body 3D Ahtisham Standing Centered IN FRONT of typography */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 -mx-16 w-[250px] sm:w-[320px] lg:w-[370px]"
              style={{ position: "absolute" }}
            >
              <img
                src={ahtishamStanding}
                alt="Ahtisham Ul Hassan standing full body"
                className="render-blend w-full object-contain"
              />
            </motion.div>
          </div>

          {/* 3 Clean Craft Cards underneath */}
          <div className="relative z-20 mx-auto mt-28 grid w-full max-w-5xl gap-5 sm:mt-36 md:grid-cols-3">
            {crafts.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="studio-surface rounded-3xl p-6 shadow-xl shadow-black/[0.04] transition hover:-translate-y-1"
                >
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${item.color}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3
                    className="mt-4 font-display text-lg font-bold"
                    style={{ color: "var(--ink)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-2 text-sm leading-relaxed"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {item.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ================= 05. JOURNEY (PK → UK) ================= */}
        <section
          id="path"
          className="relative mx-auto max-w-6xl px-4 py-24 sm:px-8"
        >
          <div className="mb-12 text-center">
            <p
              className="font-mono text-[11px] uppercase tracking-[0.24em]"
              style={{ color: "var(--ink-muted)" }}
            >
              ( PATH )
            </p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl"
              style={{ color: "var(--ink)" }}
            >
              Gujranwala to London.
            </h2>
          </div>

          <div className="space-y-5">
            {journey.map((item, idx) => {
              const Icon = item.type === "Experience" ? Briefcase : GraduationCap;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="studio-surface rounded-3xl p-6 shadow-xl shadow-black/[0.04] sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                          idx === 0
                            ? "bg-[#7c3aed] text-white"
                            : idx === 1
                            ? "bg-zinc-950 text-white"
                            : "bg-[#a3e635] text-zinc-950"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <h3
                          className="font-display text-lg font-bold sm:text-xl"
                          style={{ color: "var(--ink)" }}
                        >
                          {item.title}
                        </h3>
                        <p className="text-xs font-semibold text-purple-600">
                          {item.organization}
                        </p>
                      </div>
                    </div>
                    <span
                      className="rounded-full px-3 py-1 font-mono text-[11px]"
                      style={{
                        border: "1px solid var(--border)",
                        color: "var(--ink-muted)",
                      }}
                    >
                      {item.location}
                    </span>
                  </div>

                  <p
                    className="mt-4 text-sm leading-relaxed"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {item.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full px-3 py-1 font-mono text-[10px]"
                        style={{
                          border: "1px solid var(--border)",
                          color: "var(--ink)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ================= 06. CONTACT ================= */}
        <section
          id="contact"
          className="relative mx-auto max-w-5xl px-4 pb-28 pt-16 sm:px-8"
        >
          <div className="studio-surface rounded-[2rem] p-8 shadow-2xl shadow-black/[0.06] sm:p-12">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p
                  className="font-mono text-[11px] uppercase tracking-[0.24em]"
                  style={{ color: "var(--ink-muted)" }}
                >
                  ( CONTACT )
                </p>
                <h2
                  className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
                  style={{ color: "var(--ink)" }}
                >
                  Let&apos;s build &amp; connect.
                </h2>
                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Based in London, UK. Working at {profile.company}. Reach out for
                  accounting, management systems, or software engineering collaborations.
                </p>

                <div className="mt-6 space-y-2.5 text-sm">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-2.5 font-medium transition hover:text-purple-600"
                    style={{ color: "var(--ink)" }}
                  >
                    <Mail className="h-4 w-4 text-purple-600" />
                    {profile.email}
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 font-medium transition hover:text-purple-600"
                    style={{ color: "var(--ink)" }}
                  >
                    <ArrowUpRight className="h-4 w-4 text-purple-600" />
                    LinkedIn Profile
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <CheckCircle2 className="h-12 w-12 text-purple-600" />
                    <h3
                      className="mt-3 font-display text-xl font-bold"
                      style={{ color: "var(--ink)" }}
                    >
                      Message Received
                    </h3>
                    <p
                      className="mt-1 text-sm"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      Connect EmailJS or Formspree to receive live messages.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-5 rounded-full bg-zinc-950 px-5 py-2 text-xs font-semibold text-white"
                    >
                      Send Another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        placeholder="Your name"
                        className="w-full rounded-2xl px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-purple-500/40"
                        style={{
                          backgroundColor: "var(--surface-strong)",
                          border: "1px solid var(--border)",
                          color: "var(--ink)",
                        }}
                      />
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        placeholder="Email address"
                        className="w-full rounded-2xl px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-purple-500/40"
                        style={{
                          backgroundColor: "var(--surface-strong)",
                          border: "1px solid var(--border)",
                          color: "var(--ink)",
                        }}
                      />
                    </div>
                    <textarea
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      placeholder="Write your message..."
                      className="w-full resize-none rounded-2xl px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-purple-500/40"
                      style={{
                        backgroundColor: "var(--surface-strong)",
                        border: "1px solid var(--border)",
                        color: "var(--ink)",
                      }}
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-7 py-3 text-xs font-semibold text-white shadow-lg transition hover:bg-purple-700"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Fixed Bottom Timeline Bar with DAY · DUSK · NIGHT switcher */}
      <BottomTimeline theme={theme} setTheme={setTheme} />
    </div>
  );
}
