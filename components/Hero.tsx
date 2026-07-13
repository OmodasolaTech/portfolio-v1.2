import Link from "next/link";
import { siteContent } from "@/lib/content";

export function Hero() {
  return (
    <section className="hero" aria-label="Hero">
      <div className="hero__foreground">
        <div className="hero__scene">
          <p className="hero__descriptor">{siteContent.hero.descriptor}</p>
          <h1 className="hero__headline">{siteContent.hero.headline}</h1>
          <Link href="#contact" className="hero__cta">
            <span className="hero__cta-label">Let's talk</span>
            <svg
              className="hero__cta-arrow"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}