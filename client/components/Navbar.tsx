import ThemeToggle from "./ThemeToggle";
import { Github, Linkedin, Mail } from "lucide-react";
import { RippleButton } from "./RippleButton";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-4 z-50">
      <nav className="mx-auto w-[92%] max-w-6xl rounded-2xl border border-border/60 bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 sm:px-6 py-3 shadow-[0_8px_30px_rgb(31,38,135,0.12)]">
        <div className="flex items-center justify-between gap-3">
          <a href="#top" className="font-extrabold tracking-tight text-lg">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              DK
            </span>
          </a>
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3 py-2 text-sm rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/Dhrumil1451"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="h-9 w-9 inline-flex items-center justify-center rounded-full hover:bg-muted/70 transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/dhrumil-kharadi-716a4b358"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="h-9 w-9 inline-flex items-center justify-center rounded-full hover:bg-muted/70 transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:dhrumilkharadi35@gmail.com"
              aria-label="Email"
              className="h-9 w-9 inline-flex items-center justify-center rounded-full hover:bg-muted/70 transition-colors"
            >
              <Mail className="h-5 w-5" />
            </a>
            <ThemeToggle />
            <a href="#contact" className="hidden sm:block">
              <RippleButton className="ml-1" variant="primary">
                Hire Me
              </RippleButton>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
