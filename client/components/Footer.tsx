export default function Footer() {
  return (
    <footer className="py-10 border-t border-border/60 mt-16">
      <div className="mx-auto w-[92%] max-w-6xl text-sm text-muted-foreground flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>
          © {new Date().getFullYear()} Dhrumil Kharadi. All rights reserved.
        </p>
        <p className="text-xs">
          Built with React, Tailwind CSS, and Framer Motion.
        </p>
      </div>
    </footer>
  );
}
