import Link from "next/link";
import { CaseCard } from "@/components/CaseCard";
import { Footer } from "@/components/Footer";
import { cases } from "@/data/cases";

export default function HomePage() {
  return (
    <main>
      <section className="container" aria-label="Hero">
        <p className="muted">Personal portfolio</p>
        <h1>Creative Producer</h1>
        <p>Motion Design, Compositing, Concept Development</p>
        <p>
          6 years in motion design, 4 years in commercial production for major clients. I combine
          hands-on execution with creative producing across motion, post and visual concept
          development.
        </p>
        <div className="button-row">
          <Link href="/cases" className="button">
            View Cases
          </Link>
          <Link href="/about" className="button secondary">
            About Me
          </Link>
        </div>
      </section>

      <section className="container" aria-label="Selected cases">
        <h2>Selected Cases</h2>
        <div className="grid grid-2">
          {cases.slice(0, 4).map((item) => (
            <CaseCard item={item} key={item.slug} />
          ))}
        </div>
      </section>

      <section className="container" aria-label="Expertise">
        <h2>Expertise</h2>
        <div className="grid grid-2">
          <div className="block container">
            <h3>Production Thinking</h3>
            <p>
              Concept shaping, treatment logic, and realistic production planning from brief to final
              delivery.
            </p>
          </div>
          <div className="block container">
            <h3>Motion + Post Craft</h3>
            <p>
              Direction of motion language, compositing quality control, and practical pipeline
              decisions under timeline pressure.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
