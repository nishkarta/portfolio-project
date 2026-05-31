"use client";
import { motion } from "framer-motion";
import { GitFork, Link2, Mail, ArrowUpRight } from "lucide-react";

const links = [
  { icon: Mail, label: "Email", value: "nishkarta@gmail.com", href: "mailto:nishkarta@gmail.com" },
  { icon: GitFork, label: "GitHub", value: "github.com/nishkarta", href: "https://github.com/nishkarta" },
  { icon: Link2, label: "LinkedIn", value: "linkedin.com/in/nariska-amalia", href: "https://www.linkedin.com/in/nariska-amalia/" },
];

export default function Contact() {
  return (
    <section id="contact" className="px-6 md:px-16 py-32 border-t border-(--border)">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-baseline gap-4 mb-16"
        >
          <span className="text-(--accent) text-xs tracking-[0.3em] uppercase">04.</span>
          <h2 className="serif text-4xl md:text-5xl text-(--text)">Contact</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="serif italic text-3xl md:text-4xl text-(--text) leading-snug mb-4">
              Let’s build something great together.
            </p>
            <p className="text-(--text-muted) text-sm leading-relaxed">
              Open to full-stack roles, freelance projects, and interesting collaborations.
              Drop me a message — I reply within 24 hours.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="space-y-3"
          >
            {links.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="group flex items-center justify-between p-4 border border-(--border) hover:border-(--accent) transition-all duration-200"
                style={{ background: "var(--surface)" }}
              >
                <div className="flex items-center gap-4">
                  <Icon size={14} className="text-(--accent)" />
                  <div>
                    <div className="text-[10px] tracking-widest uppercase text-(--text-muted)">{label}</div>
                    <div className="text-xs text-(--text) mt-0.5">{value}</div>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-(--text-muted) group-hover:text-(--accent) transition-colors" />
              </a>
            ))}
          </motion.div>
        </div>

        <div className="mt-24 pt-8 border-t border-(--border) flex flex-col md:flex-row md:items-center justify-between gap-4">
          <span className="text-(--text-muted) text-xs">© 2026 Nariska Amalia</span>
          <span className="text-(--text-muted) text-xs">Designed & built with Next.js · TypeScript · Tailwind</span>
        </div>
      </div>
    </section>
  );
}
