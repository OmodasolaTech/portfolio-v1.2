"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { siteContent } from "@/lib/content";
import { ProjectPoster } from "./ProjectPoster";

export function SelectedWork() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const sectionEntered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !sectionEntered.current) {
          sectionEntered.current = true;
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!sectionEntered.current) return;
    setActiveVideo(hoveredProject ?? "sitelytics");
  }, [hoveredProject]);

  const handleActivate = useCallback((id: string) => {
    setHoveredProject(id);
  }, []);

  const handleDeactivate = useCallback(() => {
    setHoveredProject(null);
  }, []);

  const subtitle =
    typeof window !== "undefined" && "ontouchstart" in window
      ? siteContent.work.subtitleMobile
      : siteContent.work.subtitle;

  return (
    <section
      id="work"
      ref={ref}
      className={`selected-work${visible ? " selected-work--visible" : ""}`}
      aria-label="Selected work"
    >
      <div className="selected-work__inner">
        <header className="selected-work__header">
          <h2 className="selected-work__heading">
            {siteContent.work.heading}
          </h2>
          <p className="selected-work__subtitle">{subtitle}</p>
        </header>

        <div className="selected-work__grid">
          {siteContent.work.projects.map((project, i) => (
            <div
              key={project.id}
              className="selected-work__cell"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <ProjectPoster
                project={project}
                videoActive={activeVideo === project.id}
                onVideoActivate={handleActivate}
                onVideoDeactivate={handleDeactivate}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
