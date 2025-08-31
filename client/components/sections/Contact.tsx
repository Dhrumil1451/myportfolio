import Section from "../Section";
import { RippleButton } from "../RippleButton";
import { Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Contact() {
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement & {
      name: { value: string };
      email: { value: string };
      message: { value: string };
    };
    if (!form.name.value || !form.email.value || !form.message.value) {
      toast.error("Please fill out all fields.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    toast.success("Message sent! I'll get back to you soon.");
    form.reset();
  }

  return (
    <Section id="contact">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Contact
          </h2>
          <p className="mt-3 text-muted-foreground">
            Have a project in mind or want to collaborate? Let's talk.
          </p>
          <div className="mt-6 flex items-center gap-2">
            <a
              href="https://github.com/Dhrumil1451"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border/60 px-3 py-2 hover:bg-muted/60"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/dhrumil-kharadi-716a4b358"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border/60 px-3 py-2 hover:bg-muted/60"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href="mailto:dhrumilkharadi35@gmail.com"
              className="inline-flex items-center gap-2 rounded-xl border border-border/60 px-3 py-2 hover:bg-muted/60"
            >
              <Mail className="h-4 w-4" /> Email
            </a>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-2xl border border-border/60 bg-card/60 p-6 backdrop-blur shadow-sm"
        >
          <div className="grid gap-4">
            <div>
              <label htmlFor="name" className="text-sm text-muted-foreground">
                Name
              </label>
              <input
                id="name"
                name="name"
                className="mt-1 w-full rounded-xl border border-border bg-background/60 px-3 py-2 outline-none focus:ring-2 focus:ring-ring/50"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm text-muted-foreground">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="mt-1 w-full rounded-xl border border-border bg-background/60 px-3 py-2 outline-none focus:ring-2 focus:ring-ring/50"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="text-sm text-muted-foreground"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="mt-1 w-full rounded-xl border border-border bg-background/60 px-3 py-2 outline-none focus:ring-2 focus:ring-ring/50"
                placeholder="Tell me about your project..."
              />
            </div>
            <div className="flex justify-end">
              <RippleButton disabled={loading}>
                {loading ? "Sending..." : "Send Message"}
              </RippleButton>
            </div>
          </div>
        </form>
      </div>
    </Section>
  );
}
