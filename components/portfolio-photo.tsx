import Image from "next/image";

type PortfolioPhotoProps = {
  alt: string;
  category: string;
  className: string;
  description: string;
  direction: "left" | "right";
  image: string;
  title: string;
};

export default function PortfolioPhoto({
  alt,
  category,
  className,
  description,
  direction,
  image,
  title,
}: PortfolioPhotoProps) {
  return (
    <article
      className={`visual-story-card visual-story-card--portrait ${className} reveal-on-scroll reveal-from-${direction}`}
    >
      <div className="visual-story-art visual-story-art--portrait">
        <Image
          alt={alt}
          className="visual-story-image"
          fill
          sizes="(max-width: 680px) 100vw, 40vw"
          unoptimized
          src={image}
        />
      </div>
      <div className="visual-story-copy">
        <div>
          <span className="visual-story-category">{category}</span>
          <h3>{title}</h3>
        </div>
        <p>{description}</p>
      </div>
    </article>
  );
}
