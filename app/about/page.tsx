import { Footer } from "@/components/Footer";

export default function AboutPage() {
  return (
    <main>
      <section className="container">
        <p className="muted">About</p>
        <h1>Production-minded creative profile</h1>
        <p>
          I work between visual concept development and execution. My practice combines motion
          design craft, compositing depth, and producer-level responsibility for quality, schedule,
          and communication.
        </p>
      </section>

      <section className="container block">
        <h2>Career Path / Timeline</h2>
        <p>[Replace with your real timeline: studio roles, freelance milestones, key client phases.]</p>
      </section>

      <section className="container block">
        <h2>Skills & Strengths</h2>
        <div className="grid grid-2">
          <p>Creative concept framing and treatment structuring</p>
          <p>Motion systems for campaign and product communication</p>
          <p>Compositing supervision and finishing quality control</p>
          <p>Shot planning and production-aware post pipelines</p>
        </div>
      </section>

      <section className="container block">
        <h2>Tools & Pipeline Knowledge</h2>
        <p>
          [Replace with your actual software stack: After Effects, Cinema 4D, Nuke, Houdini,
          Resolve, Figma, Notion, Frame.io, etc.]
        </p>
      </section>

      <section className="container block">
        <h2>Communication & Leadership</h2>
        <p>
          Comfortable leading conversations between clients, agency teams, directors, and post
          artists. I focus on clear decision points, realistic planning, and calm delivery.
        </p>
      </section>

      <Footer />
    </main>
  );
}
