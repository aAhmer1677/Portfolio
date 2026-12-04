"use client";

import Link from "next/link";
import { useState } from "react";
import type { PortfolioProject } from "@/lib/portfolio";
import ProjectScreenshot from "@/components/project-screenshot";

type ProjectFlipCardProps = {
  project: PortfolioProject;
};

export default function ProjectFlipCard({ project }: ProjectFlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <article
      className={`featured-card reveal-on-scroll ${project.id === "vitals-os" ? "tone-teal" : "tone-blue"}${flipped ? " is-flipped" : ""}`}
    >
      <div className="featured-card-inner" id={`project-card-${project.id}`}>
        <div
          aria-hidden={flipped}
          className="featured-card-face featured-card-front"
          inert={flipped}
        >
          <ProjectScreenshot placement="featured" project={project} />
          <div className="featured-meta">
            <span>
              {project.type} <span aria-hidden="true">·</span> {project.status}
            </span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        </div>
        <div
          aria-hidden={!flipped}
          className="featured-card-face featured-card-back"
          inert={!flipped}
        >
          <span className="eyebrow">
            {project.number} / PROJECT NOTES
          </span>
          <h3>{project.title}</h3>
          <p>{project.details}</p>
          <div aria-label="Technologies" className="tag-list">
            {project.stack.map((item) => (
              <span className="tag" key={item}>
                {item}
              </span>
            ))}
          </div>
          <Link className="text-link" href={`/projects#${project.id}`}>
            Explore project <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <button
        aria-controls={`project-card-${project.id}`}
        aria-label={`${flipped ? "Show preview of" : "Show details for"} ${project.title}`}
        aria-pressed={flipped}
        className="flip-toggle"
        onClick={() => setFlipped((current) => !current)}
        type="button"
      >
        <span aria-hidden="true" className="flip-toggle-icon">
          ↻
        </span>
        {flipped ? "Preview" : "Details"}
      </button>
    </article>
  );
}
