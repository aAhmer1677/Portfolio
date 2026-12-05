import type { Metadata } from "next";
import ProjectImageGallery from "@/components/project-image-gallery";
import ProjectScreenshot from "@/components/project-screenshot";
import SectionHeading from "@/components/section-heading";
import { createPageMetadata } from "@/lib/seo";
import { projects } from "@/lib/portfolio";

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description:
    "Software, hardware, and programming projects by Abdullah Ahmer, including VitalsOS, a custom macropad, smartwatch electronics, and Codeforces practice.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="page-shell page-content">
      <div className="page-intro reveal-on-scroll">
        <SectionHeading
          eyebrow="SOFTWARE · ELECTRONICS · ALGORITHMS"
          title="Projects"
          description="A few projects I’m working on, plus what I practise on Codeforces. Anything unfinished is clearly marked."
        />
      </div>
      <div className="project-list">
        {projects.map((project) => (
          <article
            className={`project-detail${project.gallery.length > 0 || project.image ? "" : " project-detail--text-only"} reveal-on-scroll`}
            id={project.id}
            key={project.id}
          >
            {project.gallery.length > 0 ? (
              <ProjectImageGallery project={project} />
            ) : project.image ? (
              <ProjectScreenshot placement="detail" project={project} />
            ) : null}
            <div className="project-detail-copy">
              <span className="eyebrow">
                {project.type} <span className="availability-divider">·</span>{" "}
                {project.status}
              </span>
              <h2>{project.title}</h2>
              <p className="project-subtitle">{project.subtitle}</p>
              <p>{project.description}</p>
              <p>{project.details}</p>
              <div aria-label="Technologies" className="tag-list">
                {project.stack.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
              {project.href ? (
                <a
                  className="text-link"
                  href={project.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  View Codeforces profile <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
