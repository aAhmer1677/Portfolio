import type { Metadata } from "next";
import SectionHeading from "@/components/section-heading";
import { achievements } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Achievements",
  description: "Competition results and academic recognition listed in Abdullah Ahmer's CV.",
};

export default function AchievementsPage() {
  return (
    <div className="page-shell page-content">
      <div className="page-intro achievement-intro reveal-on-scroll">
        <SectionHeading
          eyebrow="COMPETITIONS & ACADEMIC RECOGNITION"
          title="Maths, coding, and competitions."
          description="Some results from the competitions I’ve taken part in over the past few years."
        />
      </div>
      <div className="achievement-list">
        {achievements.map((achievement, index) => (
          <article
            className="achievement-card reveal-on-scroll"
            key={`${achievement.title}-${achievement.period}`}
          >
            <div className="achievement-card-meta">
              <span className="achievement-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="achievement-category">{achievement.category}</span>
              <time className="achievement-date">{achievement.period}</time>
            </div>
            <div className="achievement-copy">
              <h2>
                {achievement.href ? (
                  <a href={achievement.href} rel="noreferrer" target="_blank">
                    {achievement.title}
                  </a>
                ) : (
                  achievement.title
                )}
              </h2>
              <p className="achievement-description">{achievement.description}</p>
              {achievement.result ? (
                <p className="achievement-result">{achievement.result}</p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
