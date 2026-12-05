import Image from "next/image";
import type { PortfolioProject } from "@/lib/portfolio";

type ProjectImageGalleryProps = {
  project: PortfolioProject;
};

export default function ProjectImageGallery({
  project,
}: ProjectImageGalleryProps) {
  if (project.gallery.length === 0) return null;

  return (
    <div aria-label={`${project.title} images`} className="project-image-gallery">
      {project.gallery.map((image) => (
        <figure className="project-image-gallery-item" key={image.src}>
          <div className="project-image-gallery-frame">
            <Image
              alt={image.alt}
              className="project-image-gallery-image"
              fill
              quality={90}
              sizes="(max-width: 760px) 50vw, 25vw"
              src={image.src}
            />
          </div>
          <figcaption>{image.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
