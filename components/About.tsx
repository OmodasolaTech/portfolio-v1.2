import { siteContent } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="about" aria-label="About">
      <div className="about__inner">
        <h2 className="about__name">{siteContent.about.name}</h2>
        <p className="about__philosophy">{siteContent.about.philosophy}</p>
      </div>
    </section>
  );
}
