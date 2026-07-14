import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { SelectedWork } from "@/components/SelectedWork";
import { Lab } from "@/components/Lab";

export default function HomePage() {
  return (
    <main className="app-shell" aria-label="Portfolio">
      <SiteHeader />
      <div className="hero-about-scene">
        <div className="hero-about-scene__media">
          <Image
            src="/assets/images/hero-image.jpg"
            alt=""
            fill
            priority
            className="hero-about-scene__image"
            sizes="100vw"
          />
          <div className="hero-about-scene__overlay" aria-hidden="true" />
        </div>
        <Hero />
        <About />
      </div>
      <SelectedWork />
      <Lab />
    </main>
  );
}
