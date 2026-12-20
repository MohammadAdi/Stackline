"use client";
import { useEffect, useState } from "react";
import { content, steps } from "@/data/content";
import { Trigger } from "@/components/forms/Dialog";

const groups = ["companies", "talents"] as const;
export function Process() {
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
    <section className="wrap process section text-center relative">
      {groups.map((key) => (
        <span key={key} id={key} className="absolute top-0 left-0" />
      ))}
      <p className="eyebrow center">The first conversation</p>
      <h2>A straightforward way to start</h2>
      <div className="switch" role="tablist" aria-label="How it works">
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
            {i ? "For Talents" : "For Companies"}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="steps" aria-labelledby={"tab-" + active}>
        <ol>
          {steps[groups[active]].map(([title, text], i) => (
            <li key={title}>
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        {active ? (
          <Trigger kind="talent">{content.register}</Trigger>
        ) : (
          <Trigger kind="business">{content.discuss}</Trigger>
        )}
      </div>
    </section>
  );
}
