"use client";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 pt-20 overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      {/* Glow */}
      <div
        className="absolute top-1/3 -left-32 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ background: "var(--accent)" }}
      />

      <div className="relative z-10 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-(--accent) text-xs tracking-[0.3em] uppercase mb-6"
        >
          ✦ &nbsp; Available for freelance &nbsp; ✦
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="serif text-[clamp(3rem,9vw,8rem)] leading-[0.95] tracking-[-0.02em] mb-8"
        >
          <span className="block text-(--text)">Nariska</span>
          <span className="block italic text-(--accent)">Amalia</span>
          {/* <span className="block text-[var(--text)]">Islami</span> */}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col md:flex-row md:items-center gap-6 max-w-2xl"
        >
          <p className="text-(--text-muted) text-sm leading-relaxed">
            Full Stack Web Developer based in Jakarta. I craft fast, accessible,
            and beautiful web experiences — from pixel-perfect UIs to robust backends.
          </p>
          <a
            href="#projects"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 text-xs tracking-widest uppercase font-medium transition-all duration-200 border"
            style={{
              borderColor: "var(--accent)",
              color: "var(--accent)",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = "var(--accent)";
              (e.currentTarget as HTMLElement).style.color = "var(--bg)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.color = "var(--accent)";
            }}
          >
            View Work
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-16 flex items-center gap-2 text-(--text-muted) text-xs tracking-widest"
        >
          <ArrowDown size={12} className="animate-bounce" />
          scroll
        </motion.div>
      </div>

      {/* Floating badge */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute right-8 bottom-24 hidden lg:flex flex-col items-end gap-1 text-right"
      >
        <span className="text-(--text-muted) text-[10px] tracking-[0.2em] uppercase">Based in</span>
        <span className="text-(--text) text-xs">Jakarta, Indonesia 🇮🇩</span>
      </motion.div>
    </section>
  );
}
