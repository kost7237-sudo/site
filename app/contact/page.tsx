import { Footer } from "@/components/Footer";

export default function ContactPage() {
  return (
    <main>
      <section className="container">
        <p className="muted">Contact</p>
        <h1>Let&apos;s discuss the next project</h1>
        <p>
          Available for concept-led commercial production, motion systems, and post-driven visual
          development.
        </p>
      </section>

      <section className="container block">
        <h2>Direct Contacts</h2>
        <p>
          Email: <span className="muted">[replace-with-your-email@example.com]</span>
        </p>
        <p>
          Telegram: <span className="muted">[@replace_with_username]</span>
        </p>
        <p>
          Behance: <span className="muted">[behance.net/replace]</span>
        </p>
        <p>
          Other links: <span className="muted">[LinkedIn / Vimeo / Instagram if relevant]</span>
        </p>
      </section>

      <Footer />
    </main>
  );
}
