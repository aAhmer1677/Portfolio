import Image from "next/image";
import type { PortfolioProject } from "@/lib/portfolio";

type ProjectScreenshotProps = {
  project: PortfolioProject;
  placement: "featured" | "detail" | "hero";
};

export default function ProjectScreenshot({
  project,
  placement,
}: ProjectScreenshotProps) {
  if (!project.image) return null;

  return (
    <figure className={`project-screenshot project-screenshot--${placement}`}>
      <Image
        alt={`Screenshot of ${project.title}`}
        className="project-screenshot-image"
        fill
        sizes={
          placement === "featured"
            ? "(max-width: 680px) 100vw, 50vw"
            : placement === "hero"
              ? "(max-width: 680px) 100vw, 55vw"
              : "(max-width: 680px) 100vw, 55vw"
        }
        quality={90}
        src={project.image}
      />
    </figure>
  );
}
