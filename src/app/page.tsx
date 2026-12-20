import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { site } from "@/config/site";
import {
  services,
  strengths,
  roles,
  content,
  hero,
  clientDeliverables,
} from "@/data/content";
import { Forms, Trigger } from "@/components/forms/Dialog";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/layout/Footer";
import { live } from "@/lib/services/config";

export default function Home() {
  return (
    <main id="main">
      <Forms siteKey={live?.TURNSTILE_SITE_KEY ?? null}>
        <section className="hero" id="home">
          <div className="wrap hero-inner">
            <div>
              <p className="eyebrow">{site.title}</p>
              <h1>
                {hero.heading[0]} <br />
                <em>{hero.heading[1]}</em> {hero.heading[2]} <br />
                {hero.heading[3]}
              </h1>
              <p className="lead">{hero.intro}</p>
              <div className="actions">
                <Trigger kind="business">{hero.hire}</Trigger>
                <Trigger kind="talent" secondary>
                  {hero.join}
                </Trigger>
              </div>
              <p className="trust-note">{content.trustNote}</p>
            </div>
            <div className="hero-photo">
              <Image
                src="/images/engineering.webp"
                alt="Two engineers reviewing their work together at a monitor in a sunlit office"
                fill
                sizes="(max-width: 760px) 100vw, (max-width: 1100px) 72vw, 828px"
                className="object-cover"
                preload
                quality={85}
              />
            </div>
          </div>
        </section>
        <section id="services" className="tint section">
          <div className="wrap">
            <p className="eyebrow center">Services</p>
            <h2 className="text-center">{content.services}</h2>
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
        <section id="what-you-receive" className="section wrap">
          <div className="receive-head">
            <div>
              <p className="eyebrow">For companies</p>
              <h2>{content.receiveTitle}</h2>
            </div>
            <p>{content.receiveIntro}</p>
          </div>
          <div className="deliverables grid sm:grid-cols-2 lg:grid-cols-4">
            {clientDeliverables.map((item, index) => (
              <article key={item.title}>
                <span className="step-number">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="section wrap split" id="approach">
          <div className="photo relative">
            <Image
              src="/images/discussion.webp"
              alt="Two colleagues discussing a project over a laptop"
              fill
              sizes="(max-width: 760px) 100vw, 540px"
              className="object-cover object-[50%_68%]"
            />
          </div>
          <div>
            <p className="eyebrow">A little context</p>
            <h2>{content.why}</h2>
            <p className="my-6">{content.perspective}</p>
            <ul className="grid gap-3">
              {strengths.map((s) => (
                <li
                  key={s}
                  className="flex gap-3 items-center font-medium text-navy"
                >
                  <CircleCheck className="text-teal shrink-0" size={20} />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="section tint text-center">
          <div className="wrap">
            <p className="eyebrow center">Recruitment focus</p>
            <h2>{content.expertise}</h2>
            <p className="mx-auto mt-5 max-w-2xl">{content.focus}</p>
            <ul className="roles grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {roles.map(([name, Icon]) => (
                <li key={name}>
                  <Icon size={24} strokeWidth={1.7} />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Process />
        <section id="about" className="tint section">
          <div className="wrap split">
            <div>
              <p className="eyebrow">About Stacklane</p>
              <h2>
                {content.about[0]}
                <br />
                <em>{content.about[1]}</em>
              </h2>
              <div className="byline">
                {site.portrait && (
                  <Image
                    src={site.portrait}
                    width={72}
                    height={72}
                    className="rounded-full object-cover size-18"
                    alt={site.founder}
                  />
                )}
                <div>
                  <h3>{site.founder}</h3>
                  <p>{site.role}</p>
                </div>
              </div>
              <p className="industry-note">{content.industryNote}</p>
            </div>
            <div className="grid gap-4">
              <p>{content.founderIntro}</p>
              <p>{content.bio}</p>
              <p>{content.connection}</p>
            </div>
          </div>
        </section>
        <section className="section tint faq-section">
          <div className="wrap faq-layout">
            <div>
              <p className="eyebrow">Before we connect</p>
              <h2>A few practical answers.</h2>
              <p className="mt-5">{site.responseNote}</p>
            </div>
            <div className="faq-list">
              {content.faq.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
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
              <Trigger kind="business">{content.discuss}</Trigger>
              <Trigger kind="talent" secondary>
                {content.register}
              </Trigger>
            </div>
            {(site.email || site.linkedin) && (
              <div className="mt-6 flex justify-center gap-6">
                <Contact />
              </div>
            )}
          </div>
        </section>
      </Forms>
    </main>
  );
}
