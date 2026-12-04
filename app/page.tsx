import Link from "next/link";
import PortfolioPhoto from "@/components/portfolio-photo";
import ProjectScreenshot from "@/components/project-screenshot";
import { ParticleHero } from "@/components/particle-hero";
import { interests, profile, projects, skills } from "@/lib/portfolio";

const vitalsProject = projects[0];

const highlights = [
  { value: "03", label: "NRICH contributions" },
  { value: "1478", label: "Codeforces rating" },
  { value: "02", label: "Projects in development" },
];

export default function HomePage() {
  return (
    <div className="landing-page" id="top">
      <section
        aria-labelledby="landing-title"
        className="landing-hero landing-hero--particle landing-name-intro"
      >
        <ParticleHero name={profile.name} />
        <h1 className="particle-hero-accessible-title" id="landing-title">
          {profile.name}
        </h1>
        <div className="page-shell landing-hero-inner landing-hero-inner--particle landing-after-intro">
          <div className="landing-hero-overline">
            <span aria-hidden="true" className="landing-status-dot" />
            <span>Student at {profile.school}</span>
            <span aria-hidden="true" className="landing-overline-divider" />
            <span>{profile.location}</span>
          </div>
          <div className="particle-hero-lockup">
            <p className="particle-hero-kicker">
              COMPUTER SCIENCE · MATHEMATICS · ENGINEERING
            </p>
            <p className="particle-hero-summary">
              I like solving problems and building things that work.
            </p>
            <div className="particle-hero-actions">
              <Link
                className="particle-hero-link particle-hero-link--primary"
                href="#work"
              >
                <span>Explore selected work</span>
                <span aria-hidden="true">↘</span>
              </Link>
              <Link className="particle-hero-link" href="/cv">
                <span>View my CV</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <div className="landing-hero-footer particle-hero-footer">
            <span>STUDENT · CODER · MAKER</span>
            <a aria-label="Scroll to About me" href="#about">
              <span />
            </a>
            <span>SCROLL TO EXPLORE</span>
          </div>
        </div>
      </section>

      <div className="landing-home-content">
        <section
          aria-labelledby="about-title"
          className="landing-about"
          id="about"
        >
          <div className="page-shell landing-about-layout">
            <div className="landing-about-copy">
              <div className="landing-section-overline">
                <span>01 / ABOUT ME</span>
                <span>{profile.location}</span>
              </div>
              <p className="landing-kicker">
                COMPUTER SCIENCE, MATHS, AND MAKING THINGS
              </p>
              <h2 id="about-title">
                What I like
                <br />
                to work on.
              </h2>
              <p className="landing-body-copy">{profile.summary}</p>
              <Link className="landing-text-link" href="/cv">
                <span>More about me</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="landing-about-card">
              <div className="landing-about-card-header">
                <span>WHAT I LIKE TO EXPLORE</span>
                <span>01 — 03</span>
              </div>
              <ul>
                {skills.slice(0, 3).map((skill, index) => (
                  <li key={skill}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span>{skill}</span>
                    <span aria-hidden="true">↗</span>
                  </li>
                ))}
              </ul>
              <div className="landing-about-card-footer">
                <span>LEARNING IN PUBLIC</span>
                <span>DOHA, QATAR</span>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="vitals-title"
          className="landing-os-section"
          id="work"
        >
          <div className="page-shell">
            <div className="landing-section-overline">
              <span>02 / SOFTWARE SYSTEMS</span>
              <span>WINDOWS 11 · C++20</span>
            </div>
            <div
              className={`landing-os-layout${vitalsProject.image ? "" : " landing-os-layout--text-only"}`}
            >
              <div className="landing-os-copy">
                <p className="landing-kicker">VITALSOS · IN DEVELOPMENT</p>
                <h2 id="vitals-title">Building VitalsOS.</h2>
                <p className="landing-body-copy">
                  {vitalsProject.description}
                </p>
                <ul
                  aria-label="Project capabilities"
                  className="landing-os-specs"
                >
                  <li>System telemetry</li>
                  <li>Native desktop app</li>
                  <li>Lightweight widgets</li>
                </ul>
                <Link
                  className="landing-text-link"
                  href="/projects#vitals-os"
                >
                  <span>Explore VitalsOS</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
              {vitalsProject.image ? (
                <div className="landing-os-visual">
                  <ProjectScreenshot
                    placement="hero"
                    project={vitalsProject}
                  />
                  <span className="landing-visual-caption">
                    VITALSOS · PROJECT SCREENSHOT
                  </span>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="practice-title"
          className="landing-practice"
          id="practice"
        >
          <div className="page-shell">
            <div className="landing-section-overline">
              <span>03 / THE PRACTICE</span>
              <Link className="landing-text-link" href="/achievements">
                <span>Achievements</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="landing-practice-heading">
              <h2 id="practice-title">What I’m working on.</h2>
              <p>
                Alongside school, I contribute to NRICH, practise on Codeforces,
                and work on software and electronics projects.
              </p>
            </div>
            <div className="landing-highlights">
              {highlights.map((highlight, index) => (
                <div className="landing-highlight" key={highlight.label}>
                  <span className="landing-highlight-index">
                    0{index + 1}
                  </span>
                  <strong>{highlight.value}</strong>
                  <span>{highlight.label}</span>
                </div>
              ))}
            </div>
            <div className="landing-interests">
              <span className="landing-kicker">CURRENTLY EXPLORING</span>
              <div className="landing-interest-list">
                {interests.technical.map((interest) => (
                  <span className="landing-interest" key={interest}>
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="beyond-title"
          className="landing-personal"
          id="personal"
        >
          <div className="page-shell landing-about-layout">
            <div className="landing-about-copy">
              <div className="landing-section-overline">
                <span>04 / OUTSIDE SCHOOL</span>
              </div>
              <h2 id="beyond-title">Outside of school.</h2>
              <p className="landing-body-copy">
                When I’m not studying for school, I'm either preparing for a competition, building hardware, building software or playing outside.
              </p>
              <div className="landing-interest-list landing-about-interests">
                {interests.beyondAcademics.map((interest) => (
                  <span className="landing-interest" key={interest}>
                    {interest}
                  </span>
                ))}
              </div>
            </div>
            <PortfolioPhoto
              alt="Abdullah Ahmer working at his desk with a computer"
              category="MY WORKSPACE"
              className="visual-story-photo--about landing-portrait"
              description="Working on software and electronics projects."
              direction="right"
              image="/images/portfolio/abdullah-at-work.png"
              title="At my desk."
            />
          </div>
        </section>

        <section
          aria-labelledby="contact-title"
          className="landing-contact"
        >
          <div className="page-shell landing-contact-inner">
            <span className="landing-section-overline">
              <span>05 / GET IN TOUCH</span>
            </span>
            <h2 id="contact-title">
              Want to talk?
              <br />
              <span>Get in touch.</span>
            </h2>
            <Link className="landing-contact-link" href="/contact">
              <span>Send me a message</span>
              <span aria-hidden="true">↗</span>
            </Link>
            <p>Mathematics · Software · Electronics</p>
          </div>
        </section>
      </div>
    </div>
  );
}
