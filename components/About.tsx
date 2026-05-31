"use client";
import { motion } from "framer-motion";

const stats = [
  { value: "2023", label: "Starting as front-end" },
  { value: "3+", label: "Years of experience" },
  // { value: "10+", label: "Projects shipped" },
  { value: "2026", label: "Turned full-stack" },
];

export default function About() {
  return (
    <section id="about" className="px-6 md:px-16 py-32 border-t border-(--border)">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-baseline gap-4 mb-10">
            <span className="text-(--accent) text-xs tracking-[0.3em] uppercase">01.</span>
            <h2 className="serif text-4xl md:text-5xl text-(--text)">About</h2>
          </div>
          <div className="space-y-4 text-(--text-muted) text-sm leading-loose">
            <p>
              Hi, I’m <span className="text-(--text)">Nariska</span> — a Front-End developer since 2023, now
              expanding into full-stack territory. I love bridging design and engineering to
              build products that feel great and work reliably.
            </p>
            <p>
              My journey started with crafting pixel-perfect UIs in React, but I’ve since grown
              into backend development with Node.js, databases, and API design. I’m passionate about
              clean code, accessibility, and performance.
            </p>
            <p>
              When I’m not coding, I’m exploring new tools and frameworks, contributing to open
              source, or sleeping :v.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-6"
        >
          {stats.map((s, i) => (
            <div
              key={s.label + i}
              className="border border-(--border) p-6 flex items-baseline gap-4"
              style={{ background: "var(--surface)" }}
            >
              <span className="serif italic text-4xl text-(--accent)">{s.value}</span>
              <span className="text-(--text-muted) text-xs tracking-widest uppercase">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
