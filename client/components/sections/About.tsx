import Section from "../Section";

export default function About() {
  return (
    <Section id="about">
      <div className="grid gap-10 md:grid-cols-[1fr,1.2fr] items-center">
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-blue-600/20 to-indigo-600/20 blur-2xl" />
          <div className="rounded-3xl border border-border/60 bg-card/60 p-8 shadow-[0_8px_30px_rgb(31,38,135,0.12)] backdrop-blur">
            <div className="mx-auto h-28 w-28 md:h-32 md:w-32 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white grid place-items-center text-3xl font-bold">
              DK
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            About Me
          </h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            I am a passionate Full Stack Developer skilled in building scalable
            web applications and modern user experiences. I work with Java,
            Python, JavaScript, MERN stack, and database systems like
            PostgreSQL/MySQL. I love creating smooth, interactive, and efficient
            digital solutions.
          </p>
        </div>
      </div>
    </Section>
  );
}
