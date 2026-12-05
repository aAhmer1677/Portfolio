import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProjectScreenshot from "@/components/project-screenshot";
import SectionHeading from "@/components/section-heading";
import { createPageMetadata } from "@/lib/seo";
import {
  contributions,
  education,
  interests,
  profile,
  projects,
  skills,
} from "@/lib/portfolio";

export const metadata: Metadata = createPageMetadata({
  title: "CV & Background",
  description:
    "Abdullah Ahmer’s CV: Doha College education, selected subjects, programming and PCB design skills, software and hardware projects, and contributions.",
  path: "/cv",
});

export default function CvPage() {
  return (
    <div className="page-shell page-content cv-page">
      <div className="cv-heading reveal-on-scroll">
        <SectionHeading
          eyebrow="CURRICULUM VITAE · 2026"
          title="My background."
          description={profile.title}
        />
        <a className="button button-primary" download href="/cv.pdf">
          Download CV <span aria-hidden="true">↓</span>
        </a>
      </div>

      <section
        aria-labelledby="profile-heading"
        className="cv-profile reveal-on-scroll"
      >
        <div>
          <span className="eyebrow" id="profile-heading">
            PROFILE
          </span>
          <p>{profile.summary}</p>
          <div className="cv-profile-photo">
            <Image
              alt="Abdullah Ahmer working at his desk with a computer"
              fill
              sizes="(max-width: 680px) 100vw, 35vw"
              unoptimized
              src="/images/portfolio/abdullah-at-work.png"
            />
          </div>
        </div>
        <div className="cv-facts">
          <div className="cv-fact">
            <span className="fact-index">01</span>
            <div>
              <span className="fact-label">Location</span>
              <strong>{profile.location}</strong>
              <span className="fact-note">{profile.phone}</span>
            </div>
          </div>
          <div className="cv-fact">
            <span className="fact-index">02</span>
            <div>
              <span className="fact-label">Codeforces</span>
              <strong>1478 rating</strong>
              <a
                className="fact-note"
                href={profile.codeforces}
                rel="noreferrer"
                target="_blank"
              >
                View profile ↗
              </a>
            </div>
          </div>
          <div className="cv-fact">
            <span className="fact-index">03</span>
            <div>
              <span className="fact-label">GitHub</span>
              <strong>aAhmer_1677</strong>
              <a
                className="fact-note"
                href={profile.github}
                rel="noreferrer"
                target="_blank"
              >
                View profile ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="education-heading"
        className="cv-section-block reveal-on-scroll"
      >
        <div className="cv-section-heading">
          <span className="eyebrow">01 / EDUCATION</span>
          <h2 id="education-heading">Education.</h2>
        </div>
        <div className="education-list">
          {education.map((item, index) => (
            <article className="education-item" key={item.institution}>
              <span className="fact-index">{String(index + 1).padStart(2, "0")}</span>
              <div className="education-main">
                <h3>{item.institution}</h3>
                <span>{item.yearGroup}</span>
                {item.subjects.length > 0 ? (
                  <div className="subject-list">
                    <span className="fact-label">Selected iGCSE subjects</span>
                    <div className="tag-list">
                      {item.subjects.map((subject) => (
                        <span className="tag" key={subject}>
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
              <span className="education-period">{item.period}</span>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="skills-heading"
        className="cv-section-block reveal-on-scroll"
      >
        <div className="cv-section-heading">
          <span className="eyebrow">02 / SKILLS</span>
          <h2 id="skills-heading">Skills.</h2>
        </div>
        <div className="cv-skill-grid">
          {skills.map((skill, index) => (
            <div className="cv-skill" key={skill}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{skill}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="work-heading"
        className="cv-section-block reveal-on-scroll"
      >
        <div className="cv-section-heading">
          <span className="eyebrow">03 / PROJECTS & INDEPENDENT WORK</span>
          <h2 id="work-heading">Projects and practice.</h2>
        </div>
        <div className="cv-work-list">
          {projects.map((project) => (
            <article className="cv-work-item" key={project.id}>
              <div>
                {project.image ? (
                  <ProjectScreenshot
                    placement="featured"
                    project={project}
                  />
                ) : null}
                <span className="eyebrow">{project.type}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p>{project.details}</p>
                <div className="tag-list">
                  {project.stack.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <span className="work-status">
                <span className="status-dot" />
                {project.status}
              </span>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="contributions-heading"
        className="cv-section-block reveal-on-scroll"
      >
        <div className="cv-section-heading">
          <span className="eyebrow">04 / CONTRIBUTIONS & VOLUNTEERING</span>
          <h2 id="contributions-heading">Other experience.</h2>
        </div>
        <div className="contribution-grid">
          {contributions.map((contribution) => (
            <article className="contribution-card" key={contribution.title}>
              <span className="eyebrow">{contribution.period}</span>
              <h3>{contribution.title}</h3>
              <p>{contribution.description}</p>
              {contribution.href ? (
                <a
                  className="text-link"
                  href={contribution.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  Visit NRICH <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="interests-heading"
        className="cv-section-block reveal-on-scroll"
      >
        <div className="cv-section-heading">
          <span className="eyebrow">05 / INTERESTS</span>
          <h2 id="interests-heading">Interests.</h2>
        </div>
        <div className="cv-interest-grid">
          <div className="cv-interest">
            <span className="fact-label">Technical</span>
            <p>{interests.technical.join(" · ")}</p>
          </div>
          <div className="cv-interest">
            <span className="fact-label">Academic</span>
            <p>{interests.academic.join(" · ")}</p>
          </div>
          <div className="cv-interest">
            <span className="fact-label">Beyond academics</span>
            <p>{interests.beyondAcademics.join(" · ")}</p>
          </div>
        </div>
      </section>

      <div className="cv-achievements-link reveal-on-scroll">
        <div>
          <span className="eyebrow">COMPETITIONS & RECOGNITION</span>
          <h2>Competition results and recognition.</h2>
        </div>
        <Link className="button button-primary" href="/achievements">
          View achievements <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className="cv-document-heading">
        <div>
          <span className="eyebrow">THE ORIGINAL DOCUMENT</span>
          <h2>Curriculum vitae</h2>
        </div>
        <Link className="text-link" href="/contact">
          Get in touch <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <div className="cv-document">
        <iframe
          aria-label="Abdullah Ahmer's CV"
          className="cv-frame"
          src="/cv.pdf#view=FitH"
          title="Abdullah Ahmer CV"
        />
      </div>
      <p className="cv-fallback">
        Having trouble viewing the PDF?{" "}
        <a href="/cv.pdf" rel="noreferrer" target="_blank">
          Open it in a new tab
        </a>
        .
      </p>
    </div>
  );
}
