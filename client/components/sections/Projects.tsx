import Section from "../Section";
import { motion } from "framer-motion";
import { Link2 } from "lucide-react";

const projects = [
  {
    name: "Freelance Hub — Marketplace",
    desc: "Fiverr‑like marketplace for jobs, gigs, instant orders, analytics, and admin.",
    tech: [
      "React",
      "TypeScript",
      "Tailwind",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
    ],
    live: "#",
  },
  {
    name: "Smart Outfit Matcher — E‑commerce",
    desc: "AI outfit recommendations, collections, checkout, auth, and profiles.",
    tech: ["React", "Tailwind", "Django", "AI", "Auth", "DB"],
    live: "#",
  },
  {
    name: "Cricket Champion — Fantasy Generator",
    desc: "ML‑driven player prediction and team generator with explainable insights.",
    tech: [
      "Python",
      "Scikit‑learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Streamlit",
      "GenAI",
    ],
    live: "#",
  },
];

export default function Projects() {
  return (
    <Section id="projects">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
          Projects
        </h2>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: i * 0.05 }}
            className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6 backdrop-blur shadow-sm hover:shadow-lg"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/0 via-transparent to-blue-600/0 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs rounded-full bg-muted px-2 py-1 text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-2">
                <a
                  href={p.live}
                  className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm bg-secondary hover:bg-secondary/80 transition-colors"
                >
                  <Link2 className="h-4 w-4" /> Live Demo
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
