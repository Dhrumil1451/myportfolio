import { cn } from "@/lib/utils";
import { motion, Variants } from "framer-motion";
import { PropsWithChildren } from "react";

const variants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Section({
  id,
  className,
  children,
  noPad,
}: PropsWithChildren<{ id?: string; className?: string; noPad?: boolean }>) {
  return (
    <section id={id} className={cn("scroll-mt-28", className)}>
      <motion.div
        variants={variants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className={cn(noPad ? "" : "mx-auto w-[92%] max-w-6xl py-16 sm:py-24")}
      >
        {children}
      </motion.div>
    </section>
  );
}
