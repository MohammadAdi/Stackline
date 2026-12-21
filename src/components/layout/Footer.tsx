import { Network, Mail, ArrowUpRight } from "lucide-react";
import { navigation } from "@/config/navigation";
import { site } from "@/config/site";
import { content, hero, services } from "@/data/content";
import { Brand } from "./Brand";

export function Contact() {
  if (!site.email && !site.linkedin) return null;

  return (
    <div className="contact-links" aria-label="Founder contact">
      {site.email && (
        <a
          className="inline-flex items-center gap-2"
          href={"mailto:" + site.email}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={"Email " + site.name}
        >
          <Mail size={17} /> Email
        </a>
      )}
      {site.linkedin && (
        <a
          className="inline-flex items-center gap-1"
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            site.linkedin.includes("/in/")
              ? site.founder + " on LinkedIn"
              : site.name + " on LinkedIn"
          }
        >
          <Network size={17} /> LinkedIn <ArrowUpRight size={16} />
        </a>
      )}
    </div>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand />
            <p className="mt-4 max-w-xs">{site.description}</p>
          </div>
          <div>
            <h3>Explore</h3>
            {navigation.map(([name, id]) => (
              <a href={"/#" + id} key={id}>
                {name}
              </a>
            ))}
          </div>
          <div>
            <h3>Services</h3>
            {services.map(({ title }, i) => (
              <a href={"/#service-" + i} key={title}>
                {title}
              </a>
            ))}
          </div>
          <div>
            <h3>Connect</h3>
            <a href="/#companies">{hero.hire}</a>
            <a href="/#talents">{hero.join}</a>
            <Contact />
            <a href="/privacy">Privacy Policy</a>
          </div>
        </div>
        <div className="flex justify-between gap-2 flex-wrap border-t border-line py-6 text-sm">
          <span>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <span>{content.disclosure}</span>
        </div>
      </div>
    </footer>
  );
}
