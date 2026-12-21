import Image from "next/image";
import { site } from "@/config/site";
import { services, roles, content, hero, introduction } from "@/data/content";
import { Forms, Trigger } from "@/components/forms/Dialog";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/layout/Footer";
import { live } from "@/lib/services/config";

export default function Home() {
  const partnerLink = site.email ? "mailto:" + site.email : site.linkedin;
  return (
    <main id="main">
      <Forms siteKey={live?.TURNSTILE_SITE_KEY ?? null}>
        <section className="hero" id="home">
          <div className="wrap hero-inner">
            <div>
              <p className="eyebrow">{site.title}</p>
              <h1>
                {hero.heading} <span>{hero.emphasis}</span>
              </h1>
              <p className="lead">{hero.intro}</p>
              <div className="actions">
                <Trigger kind="business">{hero.hire}</Trigger>
                <Trigger kind="talent" secondary>
                  {hero.join}
                </Trigger>
              </div>
              {!live && <p className="preview-note">{content.preview}</p>}
            </div>
            <div>
              <div className="hero-photo">
                <Image
                  src="/images/engineering.webp"
                  alt="Two engineers reviewing their work together at a monitor in a sunlit office"
                  fill
                  sizes="(max-width: 760px) 89vw, (max-width: 1364px) 43vw, 576px"
                  className="object-cover"
                  preload
                  quality={85}
                />
              </div>
              <p className="credibility">{hero.credibility}</p>
            </div>
          </div>
        </section>
        <section id="services" className="tint section">
          <div className="wrap">
            <h2 className="text-center text-balance">{content.services}</h2>
            <p className="mx-auto mt-5 max-w-3xl text-center text-pretty">
              {content.serviceIntro}
            </p>
            <div className="grid md:grid-cols-3 gap-6 services">
              {services.map(({ title, text, icon: Icon }, i) => (
                <article key={title} id={"service-" + i}>
                  <span className="icon">
                    <Icon size={29} strokeWidth={1.7} />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section wrap split" id="approach">
          <div>
            <div className="photo relative">
              <Image
                src="/images/discussion.webp"
                alt="Two colleagues discussing a project over a laptop"
                fill
                sizes="(max-width: 760px) 100vw, 540px"
                className="object-cover object-[50%_68%]"
              />
            </div>
            <p className="mt-5 text-pretty">{content.example}</p>
          </div>
          <div id="what-you-receive" className="deliverables">
            <h2>{content.receiveTitle}</h2>
            <p className="eyebrow mt-5" id="sample-label">
              {content.sampleLabel}
            </p>
            <dl aria-labelledby="sample-label">
              {introduction.map(([title, text]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section className="section tint text-center">
          <div className="wrap">
            <h2>{content.expertise}</h2>
            <p className="mx-auto mt-5 max-w-2xl">{content.focus}</p>
            <ul className="roles grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {roles.map(([name, Icon, examples]) => (
                <li key={name}>
                  <Icon size={24} strokeWidth={1.7} />
                  <div>
                    <h3>{name}</h3>
                    <p className="mt-2">{examples}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Process preview={!live} />
        <section id="about" className="tint section">
          <div className="wrap split">
            <div>
              <h2>{content.about}</h2>
              <div className="byline">
                {site.portrait && (
                  <div className="size-18 shrink-0 overflow-hidden rounded-full">
                    <Image
                      src={site.portrait}
                      width={144}
                      height={144}
                      className="w-[200%] max-w-none -translate-x-1/4"
                      alt=""
                    />
                  </div>
                )}
                <div>
                  <h3>{site.founder}</h3>
                  <p>{site.role}</p>
                </div>
              </div>
              {(site.email || site.linkedin) && <Contact />}
            </div>
            <div className="grid gap-4">
              {content.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
        <aside
          id="partners"
          aria-labelledby="partner-heading"
          className="wrap flex flex-wrap items-center justify-between gap-6 py-12"
        >
          <div className="max-w-2xl">
            <h2 id="partner-heading" className="text-balance">
              {content.partnerHeading}
            </h2>
            <p className="mt-3">{content.partnerIntro}</p>
          </div>
          {partnerLink && (
            <a
              className="btn secondary"
              href={partnerLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              {content.partnerAction}
            </a>
          )}
        </aside>
        <section id="faq" className="section tint faq-section">
          <div className="wrap faq-layout">
            <h2>Common questions</h2>
            <div className="faq-list">
              {content.faq.map(({ question, answer, privacy }) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                  {privacy && (
                    <p>
                      See the{" "}
                      <a className="text-teal-dark underline" href="/privacy">
                        Privacy Policy
                      </a>{" "}
                      for your data choices, updates and consent withdrawal.
                    </p>
                  )}
                </details>
              ))}
            </div>
          </div>
        </section>
        <section id="connect" className="cta section text-center">
          <div className="wrap relative">
            <h2 className="max-w-3xl mx-auto">{content.cta}</h2>
            <p className="mx-auto max-w-xl">{content.invite}</p>
            <div className="actions justify-center">
              <Trigger kind="business">{hero.hire}</Trigger>
              <Trigger kind="talent" secondary>
                {hero.join}
              </Trigger>
            </div>
            {!live && <p className="preview-note">{content.preview}</p>}
            {(site.email || site.linkedin) && (
              <div className="flex justify-center">
                <Contact />
              </div>
            )}
          </div>
        </section>
      </Forms>
    </main>
  );
}
