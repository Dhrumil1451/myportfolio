import { ButtonHTMLAttributes, forwardRef, useRef } from "react";
import { cn } from "@/lib/utils";

interface RippleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
}

export const RippleButton = forwardRef<HTMLButtonElement, RippleButtonProps>(
  ({ className, children, variant = "primary", ...props }, ref) => {
    const containerRef = useRef<HTMLButtonElement | null>(null);

    const handleClick: React.MouseEventHandler<HTMLButtonElement> = (e) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const ripple = document.createElement("span");
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      ripple.className = "ripple";
      el.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
      props.onClick?.(e);
    };

    return (
      <button
        ref={(node) => {
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as any).current = node;
          containerRef.current = node;
        }}
        onClick={handleClick}
        className={cn(
          "group relative overflow-hidden rounded-xl px-5 py-2.5 text-sm font-medium transition-all",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
          variant === "primary" &&
            "bg-gradient-to-tr from-blue-600 to-indigo-600 text-white hover:from-blue-500 hover:to-indigo-500 shadow-[0_8px_30px_rgb(31,38,135,0.17)]",
          variant === "secondary" &&
            "bg-secondary text-secondary-foreground hover:bg-secondary/80",
          variant === "ghost" && "bg-transparent hover:bg-muted/60",
          className,
        )}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">
          {children}
        </span>
      </button>
    );
  },
);

RippleButton.displayName = "RippleButton";
