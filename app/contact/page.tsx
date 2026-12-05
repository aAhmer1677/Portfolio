import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import SectionHeading from "@/components/section-heading";
import { createPageMetadata } from "@/lib/seo";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact Abdullah Ahmer in Doha, Qatar, about computer science, mathematics, software, electronics, or his projects.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="page-shell page-content contact-page">
      <div className="page-intro reveal-on-scroll">
        <SectionHeading
          eyebrow="SAY HELLO"
          title="Get in touch."
          description="Have a question or want to talk about a project? Send me a message."
        />
      </div>
      <div className="contact-layout reveal-on-scroll">
        <aside className="contact-aside">
          <span className="eyebrow">FIND ME HERE</span>
          <a href={`mailto:${profile.personalEmail}`}>
            {profile.personalEmail} <span aria-hidden="true">↗</span>
          </a>
          <a href={`mailto:${profile.schoolEmail}`}>
            {profile.schoolEmail} <span aria-hidden="true">↗</span>
          </a>
          <a href={profile.github} rel="noreferrer" target="_blank">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href={profile.codeforces} rel="noreferrer" target="_blank">
            Codeforces <span aria-hidden="true">↗</span>
          </a>
          <a href={`tel:${profile.phone.replaceAll(" ", "")}`}>
            {profile.phone} <span aria-hidden="true">↗</span>
          </a>
          <div className="contact-note">
            <span className="status-dot" />
            {profile.location}
          </div>
        </aside>
        <ContactForm />
      </div>
    </div>
  );
}
