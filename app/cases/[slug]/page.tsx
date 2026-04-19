import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { cases } from "@/data/cases";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export default function CasePage({ params }: Props) {
  const item = cases.find((c) => c.slug === params.slug);

  if (!item) {
    notFound();
  }

  return (
    <main>
      <section className="container">
        <p className="muted">{item.category}</p>
        <h1>{item.title}</h1>
        <p>{item.role}</p>
      </section>

      <section className="container block">
        <h2>Hero</h2>
        <div className="placeholder-media">replace with hero still or embedded video</div>
        <p>[Replace this block with your final Vimeo/YouTube embed or image component.]</p>
      </section>

      <section className="container block">
        <h2>Project Overview</h2>
        <p>{item.summary}</p>
      </section>

      <section className="grid grid-2 block">
        <div className="container">
          <h2>Challenge</h2>
          <p>{item.challenge}</p>
        </div>
        <div className="container">
          <h2>Solution</h2>
          <p>{item.solution}</p>
        </div>
      </section>

      <section className="container block">
        <h2>Selected Stills</h2>
        <div className="grid grid-2">
          <div className="placeholder-media">replace still 01</div>
          <div className="placeholder-media">replace still 02</div>
          <div className="placeholder-media">replace still 03</div>
          <div className="placeholder-media">replace still 04</div>
        </div>
      </section>

      <section className="container block">
        <h2>Process / Breakdown</h2>
        <p>{item.process}</p>
      </section>

      <section className="container block">
        <h2>Credits</h2>
        <p>{item.credits}</p>
      </section>

      <Footer />
    </main>
  );
}
