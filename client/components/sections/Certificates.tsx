import Section from "../Section";
import { motion } from "framer-motion";
import { FileText, ExternalLink } from "lucide-react";

const certificates = [
  {
    title: "Exploratory Data Analysis for Machine Learning",
    issuer: "IBM (Coursera)",
    date: "Jun 15, 2025",
    verify: "https://coursera.org/verify/NQF3TYEFDY8S",
    pdf: "https://cdn.builder.io/o/assets%2F7a1e16add1b34cdd9d2dab9fd1ebf297%2Fb2e273fb14004049813c992fb807bc8f?alt=media&token=e4afe0ce-b89f-491d-8ff7-77cf9236df4b&apiKey=7a1e16add1b34cdd9d2dab9fd1ebf297",
  },
  {
    title: "Introduction to HTML, CSS, & JavaScript",
    issuer: "IBM (Coursera)",
    date: "Dec 17, 2024",
    verify: "https://coursera.org/verify/SX5VJPFO7AUL",
    pdf: "https://cdn.builder.io/o/assets%2F7a1e16add1b34cdd9d2dab9fd1ebf297%2F1187f4e8ad2340eda8b46182d5d42734?alt=media&token=696f7634-90fe-4db6-b75b-e7a8f8b7577d&apiKey=7a1e16add1b34cdd9d2dab9fd1ebf297",
  },
  {
    title: "Inheritance and Data Structures in Java",
    issuer: "University of Pennsylvania (Coursera)",
    date: "May 27, 2024",
    verify: "https://coursera.org/verify/VK3JAVFTMRUW",
    pdf: "https://cdn.builder.io/o/assets%2F7a1e16add1b34cdd9d2dab9fd1ebf297%2F595adefbce754555805ae5c0de7a4983?alt=media&token=813725d4-3b0d-464b-ba5c-46f0e6b74d78&apiKey=7a1e16add1b34cdd9d2dab9fd1ebf297",
  },
];

export default function Certificates() {
  return (
    <Section id="certificates">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
        Certificates
      </h2>
      <p className="mt-3 text-muted-foreground">
        Recently earned certifications with verification links.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((c, i) => (
          <motion.article
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card/60 backdrop-blur shadow-sm hover:shadow-md"
          >
            <div className="aspect-[16/10] w-full overflow-hidden border-b border-border/60">
              <object
                data={c.pdf}
                type="application/pdf"
                className="h-full w-full"
              >
                <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                  <FileText className="mr-2 h-5 w-5" /> PDF preview unavailable
                </div>
              </object>
            </div>
            <div className="p-4">
              <h3 className="text-base font-semibold leading-tight">
                {c.title}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {c.issuer} • {c.date}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <a
                  href={c.pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs bg-secondary hover:bg-secondary/80"
                >
                  <FileText className="h-4 w-4" /> View PDF
                </a>
                <a
                  href={c.verify}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs hover:bg-muted/70"
                >
                  <ExternalLink className="h-4 w-4" /> Verify
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
