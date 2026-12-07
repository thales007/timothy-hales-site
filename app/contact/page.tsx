import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import SiteShell from "@/components/SiteShell";
import { AMAZON_AUTHOR_URL, EMAIL, LINKEDIN_URL } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Contact Timothy Hales",
  description: "Get in touch with Timothy Hales by email, on LinkedIn, or through his Amazon author page.",
  path: "/contact",
  absolute: true,
});

export default function ContactPage() {
  return (
    <SiteShell>
      <section className="section">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="sec-eyebrow">Get in touch</p>
            <h1 className="sec-title">Contact</h1>
            <p className="sec-sub">
              Have a question about the books or GIS training? I&apos;d love to
              hear from you.
            </p>
          </div>

          <div className="btn-row reveal">
            <a href={`mailto:${EMAIL}`} className="btn btn--primary">
              Send me an email →
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              LinkedIn
            </a>
            <a href={AMAZON_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              Amazon author page
            </a>
          </div>
          <p className="contact__email reveal">{EMAIL}</p>
        </div>
      </section>
    </SiteShell>
  );
}
