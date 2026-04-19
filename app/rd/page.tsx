import { Footer } from "@/components/Footer";

const rdItems = [
  {
    title: "AI + Motion Pipeline Experiments",
    text: "[Replace with structured tests: prompting logic, sequence consistency, cleanup and compositing pass.]"
  },
  {
    title: "Spec Ads",
    text: "[Replace with production-oriented concept tests for products or campaigns.]"
  },
  {
    title: "Concept Development Workflows",
    text: "[Replace with your process notes from brief interpretation to treatment framing.]"
  },
  {
    title: "Product / Fashion / Visual Tests",
    text: "[Replace with curated visual studies and controlled look-development iterations.]"
  }
];

export default function RDPage() {
  return (
    <main>
      <section className="container">
        <p className="muted">Research & Development</p>
        <h1>R&D</h1>
        <p>
          Experimental work focused on production value: process reliability, visual language tests,
          and practical integration into real campaign pipelines.
        </p>
      </section>

      <section className="grid grid-2">
        {rdItems.map((item) => (
          <article className="container block" key={item.title}>
            <div className="placeholder-media">replace with still or short clip</div>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </article>
        ))}
      </section>

      <Footer />
    </main>
  );
}
