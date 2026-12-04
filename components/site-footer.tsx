import Link from "next/link";
import { profile } from "@/lib/portfolio";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="footer-brand" href="/">
          Abdullah Ahmer<span>.</span>
        </Link>
        <p>Computer science, mathematics, and engineering in progress.</p>
        <div className="footer-links">
          <a href={profile.github} rel="noreferrer" target="_blank">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href={profile.codeforces} rel="noreferrer" target="_blank">
            Codeforces <span aria-hidden="true">↗</span>
          </a>
          <a href={`mailto:${profile.personalEmail}`}>Email</a>
        </div>
        <small>© {new Date().getFullYear()} Abdullah Ahmer</small>
      </div>
    </footer>
  );
}
