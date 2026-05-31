"use client";
import { motion } from "framer-motion";
import { ExternalLink, GitFork } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    num: "01",
    title: "Salpay Web",
    description: "Earned Wage Access platform for companies",
    tags: ["React JS", "Typescript", "Tailwind"],
    live: "https://stg.salpay.id/",
    repo: "#",
    year: "2026",
  },
  {
    num: "02",
    title: "MyWorkSpace.id",
    description: "HRIS System company app handling multiple clients",
    tags: ["React JS", "SCSS", "XLSX"],
    live: "https://app.myworkspace.id/",
    repo: "#",
    year: "2024",
  },
    {
    num: "03",
    title: "Chill-Flix",
    description: "A full-stack streaming platform built with React.js, Node.js, and MySQL.",
    tags: ["React JS", "TypeScript", "MySQL", "Tailwind"],
    live: "https://chill-nariska.netlify.app/",
    repo: "https://github.com/nishkarta/chill-react",
    year: "2026",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-6 md:px-16 py-32">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-baseline gap-4 mb-16"
        >
          <span className="text-(--accent) text-xs tracking-[0.3em] uppercase">02.</span>
          <h2 className="serif text-4xl md:text-5xl text-(--text)">Projects</h2>
        </motion.div>

        <div className="space-y-0">
          {projects.map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group border-t border-(--border) py-8 grid md:grid-cols-[1fr_auto] gap-6 items-start hover:border-(--accent) transition-colors duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
                <span className="text-(--text-muted) text-xs font-medium tracking-widest mt-1 shrink-0">
                  {p.num}
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-(--text) text-lg group-hover:text-(--accent) transition-colors">
                      {p.title}
                    </h3>
                    <span className="text-(--text-muted) text-[10px] tracking-widest">{p.year}</span>
                  </div>
                  <p className="text-(--text-muted) text-sm leading-relaxed mb-4 max-w-xl">{p.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] tracking-widest uppercase px-2 py-1 border border-(--border) text-(--text-muted)"
                        style={{ background: "var(--tag-bg)" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-3 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200">
                <Link
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={p.repo === "#"}
                  className="flex items-center gap-1.5 text-(--text-muted) hover:text-(--accent) text-xs transition-colors"
                >
                  <GitFork size={14} /> Code
                </Link>
                <Link
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={p.live === "#"}
                  className="flex items-center gap-1.5 text-(--text-muted) hover:text-(--accent) text-xs transition-colors"
                >
                  <ExternalLink size={14} /> Live
                </Link>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-(--border)" />
        </div>
      </div>
    </section>
  );
}
