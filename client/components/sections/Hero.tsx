import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, FileText, Mail } from "lucide-react";
import { RippleButton } from "../RippleButton";

function useTyping(words: string[], speed = 60, pause = 1200) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const full = words[index % words.length];

  useEffect(() => {
    const t = setTimeout(
      () => {
        if (dir === 1 && text.length < full.length)
          setText(full.slice(0, text.length + 1));
        else if (dir === 1) setDir(-1);
        else if (dir === -1 && text.length > 0)
          setText(full.slice(0, text.length - 1));
        else {
          setDir(1);
          setIndex((i) => (i + 1) % words.length);
        }
      },
      dir === 1 && text.length === full.length ? pause : speed,
    );
    return () => clearTimeout(t);
  }, [text, dir, full, speed, pause, words.length]);

  return text;
}

export default function Hero() {
  const typed = useTyping([
    "Building scalable web apps",
    "Designing smooth experiences",
    "Crafting full‑stack solutions",
  ]);

  const blobRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!blobRef.current) return;
      const x = e.clientX,
        y = e.clientY;
      blobRef.current.animate(
        { transform: `translate(${x}px, ${y}px)` },
        { duration: 600, fill: "forwards" },
      );
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const gradientId = useMemo(
    () => `grad-${Math.random().toString(36).slice(2)}`,
    [],
  );

  return (
    <div id="top" className="relative overflow-hidden">
      <div
        ref={blobRef}
        className="pointer-events-none fixed inset-0 -z-10 h-24 w-24 rounded-full bg-gradient-to-tr from-indigo-500/40 to-blue-500/40 blur-2xl opacity-60"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 right-[-10%] h-80 w-80 rounded-full bg-gradient-to-tr from-blue-600/20 to-indigo-600/20 blur-3xl" />
        <div className="absolute -bottom-32 left-[-10%] h-80 w-80 rounded-full bg-gradient-to-tr from-cyan-500/20 to-sky-500/20 blur-3xl" />
      </div>

      <div className="mx-auto w-[92%] max-w-6xl pt-40 pb-20 sm:pt-48 sm:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-sm font-medium text-muted-foreground"
        >
          Hello, I'm
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight"
        >
          Dhrumil Kharadi
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-3 text-lg text-muted-foreground"
        >
          Full Stack Developer | Java, Python, MERN
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 max-w-2xl text-base sm:text-lg text-foreground/80"
        >
          <span className="text-foreground">{typed}</span>
          <span
            className="ml-1 inline-block w-3 bg-foreground/70 animate-pulse"
            style={{ height: "1em" }}
          />
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <a
            href="https://cdn.builder.io/o/assets%2F7a1e16add1b34cdd9d2dab9fd1ebf297%2F3cabc1fbf36247cbab2c838eb322ca2f?alt=media&token=8125c261-776b-4bc0-877c-c8b3c6fa9d6c&apiKey=7a1e16add1b34cdd9d2dab9fd1ebf297"
            target="_blank"
            rel="noreferrer"
          >
            <RippleButton>
              <FileText className="h-4 w-4" /> View Resume
            </RippleButton>
          </a>
          <a href="#contact">
            <RippleButton variant="secondary">
              <Mail className="h-4 w-4" /> Contact Me
            </RippleButton>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
