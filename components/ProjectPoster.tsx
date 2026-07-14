"use client";

import Link from "next/link";
import { VideoPlayer } from "./VideoPlayer";
import type { Project } from "@/lib/content";

interface ProjectPosterProps {
  project: Project;
  videoActive: boolean;
  onVideoActivate: (id: string) => void;
  onVideoDeactivate: () => void;
}

export function ProjectPoster({
  project,
  videoActive,
  onVideoActivate,
  onVideoDeactivate,
}: ProjectPosterProps) {
  return (
    <article
      className="project-poster"
      aria-label={project.name}
      onMouseEnter={() => onVideoActivate(project.id)}
      onMouseLeave={onVideoDeactivate}
    >
      <Link
        href={project.slug}
        className="project-poster__link"
        aria-label={`${project.name} — ${project.posterInsight}`}
      >
        <div className="project-poster__media">
          <VideoPlayer
            src={project.videoSrc}
            poster={project.videoPoster}
            active={videoActive}
            onActivate={() => onVideoActivate(project.id)}
            className="project-poster__video-wrap"
          />

          <div className="project-poster__overlay" aria-hidden="true">
            <p className="project-poster__insight">{project.posterInsight}</p>
            <span className="project-poster__cta">{project.cta}</span>
          </div>
        </div>
      </Link>

      <div className="project-poster__card">
        <div className="project-poster__info">
          <h3 className="project-poster__name">{project.name}</h3>
          <p className="project-poster__value-prop">{project.valueProposition}</p>
        </div>

        <hr className="project-poster__divider" />

        <div className="project-poster__impact-block">
          <p className="project-poster__role">{project.role}</p>
          <p className="project-poster__impact">{project.impact}</p>
        </div>

        <hr className="project-poster__divider" />

        <Link href={project.slug} className="project-poster__card-cta">
          {project.cta}
        </Link>
      </div>
    </article>
  );
}
