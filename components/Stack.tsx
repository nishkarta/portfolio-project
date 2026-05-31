"use client";
import { motion } from "framer-motion";

const stack = {
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux"],
  Backend: ["Node.js", "Express", "REST APIs", "JWT / Auth", "Prisma"],
  Database: ["PostgreSQL", "MySQL", "MongoDB"],
  Tools: ["Git", "GitHub Actions", "Gitlab", "Docker", "Vercel", "Figma", "Postman"],
};

export default function Stack() {
  return (
    <section id="stack" className="px-6 md:px-16 py-32 border-t border-(--border)">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-baseline gap-4 mb-16"
        >
          <span className="text-(--accent) text-xs tracking-[0.3em] uppercase">03.</span>
          <h2 className="serif text-4xl md:text-5xl text-(--text)">Stack</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px border border-(--border)"
          style={{ background: "var(--border)" }}>
          {Object.entries(stack).map(([category, items], ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.08 }}
              className="p-6"
              style={{ background: "var(--surface)" }}
            >
              <h3 className="text-(--accent) text-[10px] tracking-[0.3em] uppercase mb-5">{category}</h3>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-(--text-muted)">
                    <span className="w-1 h-1 rounded-full shrink-0" style={{ background: "var(--accent)" }} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
