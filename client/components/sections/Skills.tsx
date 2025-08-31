import Section from "../Section";
import { motion } from "framer-motion";
import { Atom, Code2, Server, Terminal, Boxes, Database } from "lucide-react";

const skills = [
  { name: "Java", icon: Terminal },
  { name: "Python", icon: Code2 },
  { name: "JavaScript", icon: Terminal },
  { name: "React", icon: Atom },
  { name: "Node.js", icon: Server },
  { name: "Express", icon: Boxes },
  { name: "MongoDB", icon: Database },
  { name: "PostgreSQL", icon: Database },
  { name: "MySQL", icon: Database },
  { name: "Tailwind CSS", icon: Boxes },
];

export default function Skills() {
  return (
    <Section id="skills">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
        Skills
      </h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {skills.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.03 }}
              className="group relative rounded-2xl border border-border/60 bg-card/60 p-5 backdrop-blur shadow-sm hover:shadow-md overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute -inset-24 bg-gradient-to-tr from-indigo-600/10 to-blue-600/10 blur-2xl" />
              </div>
              <div className="relative z-10 flex items-center gap-3">
                <div className="rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 p-2 text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-medium">{s.name}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
