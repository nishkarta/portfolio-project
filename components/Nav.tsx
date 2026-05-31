"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = ["about", "projects", "stack", "contact"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between"
        style={{
          background: scrolled ? "rgba(10,10,8,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        <a href="#" className="text-(--accent) text-xs tracking-[0.2em] uppercase font-medium">
          NISHKARTA<span className="text-(--text-muted)">.</span>DEV
        </a>

        {/* Desktop */}
        <ul className="hidden md:flex gap-8">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l}`}
                className="text-(--text-muted) text-xs tracking-[0.15em] uppercase hover:text-(--accent) transition-colors duration-200"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-(--text-muted) hover:text-(--accent) transition-colors"
        >
          <span className="text-xs tracking-widest">{open ? "✕" : "☰"}</span>
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-0 top-14.25 z-40 border-b border-(--border)"
            style={{ background: "rgba(10,10,8,0.97)", backdropFilter: "blur(12px)" }}
          >
            <ul className="flex flex-col py-6">
              {links.map((l) => (
                <li key={l}>
                  <a
                    href={`#${l}`}
                    onClick={() => setOpen(false)}
                    className="block px-6 py-3 text-xs tracking-[0.15em] uppercase text-(--text-muted) hover:text-(--accent) transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
