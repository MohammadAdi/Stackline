"use client";
import { useEffect, useState } from "react";
import { audienceLabels } from "@/config/navigation";
import { content, hero, steps } from "@/data/content";
import { Trigger } from "@/components/forms/Dialog";

const groups = ["companies", "talents"] as const;
export function Process({ preview }: { preview: boolean }) {
  const [active, setActive] = useState<0 | 1>(0);
  useEffect(() => {
    function sync() {
      const { hash } = location;
      if (hash === "#companies" || hash === "#talents")
        setActive(hash === "#companies" ? 0 : 1);
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  function select(index: 0 | 1) {
    setActive(index);
    history.replaceState(null, "", "#" + groups[index]);
    document.getElementById("tab-" + index)?.focus({ preventScroll: true });
  }
  return (
    <section
      id="how-it-works"
      className="wrap process section text-center relative"
    >
      {groups.map((key) => (
        <span key={key} id={key} className="absolute top-0 left-0" />
      ))}
      <h2 id="process-title">{content.process}</h2>
      <div className="switch" role="tablist" aria-labelledby="process-title">
        {groups.map((key, i) => (
          <button
            key={key}
            id={"tab-" + i}
            role="tab"
            tabIndex={active === i ? 0 : -1}
            aria-selected={active === i}
            aria-controls="steps"
            onClick={() => select(i === 0 ? 0 : 1)}
            onKeyDown={(e) => {
              if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
                e.preventDefault();
                select(
                  e.key === "Home" ? 0 : e.key === "End" ? 1 : active ? 0 : 1,
                );
              }
            }}
          >
            {audienceLabels[key]}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="steps" aria-labelledby={"tab-" + active}>
        {active === 1 && (
          <div className="mx-auto max-w-2xl">
            <h3 className="text-balance">{content.talentHeading}</h3>
            <p className="mt-3">{content.talentIntro}</p>
          </div>
        )}
        <p className="process-note">
          {active ? content.talentChoice : content.scope}
        </p>
        {active ? (
          <Trigger kind="talent">{hero.join}</Trigger>
        ) : (
          <Trigger kind="business">{hero.hire}</Trigger>
        )}
        {preview && <p className="preview-note">{content.preview}</p>}
        <ol>
          {steps[groups[active]].map(([title, text], i) => (
            <li key={title}>
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
