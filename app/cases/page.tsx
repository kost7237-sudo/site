import { CaseCard } from "@/components/CaseCard";
import { Footer } from "@/components/Footer";
import { cases } from "@/data/cases";

export default function CasesPage() {
  return (
    <main>
      <section className="container">
        <p className="muted">Portfolio</p>
        <h1>Cases</h1>
        <p>
          A selected list of commercial and concept-driven projects. Each page is a template ready
          for your final copy, stills and embedded video.
        </p>
      </section>

      <section className="grid grid-2">
        {cases.map((item) => (
          <CaseCard item={item} key={item.slug} />
        ))}
      </section>

      <Footer />
    </main>
  );
}
