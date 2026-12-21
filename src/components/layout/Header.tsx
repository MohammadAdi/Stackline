"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/config/navigation";
import { hero } from "@/data/content";
import { Brand } from "./Brand";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="sticky top-0 z-30 bg-white"
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) setOpen(false);
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Brand />
        <button
          className="menu"
          aria-label={open ? "Close navigation" : "Open navigation"}
          ref={toggle}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" aria-label="Main navigation" data-open={open}>
          {navigation.map(([label, id]) => (
            <a key={id} href={"/#" + id}>
              {label}
            </a>
          ))}
        </nav>
        <a className="btn primary connect" href="/#companies">
          {hero.hire} <ArrowUpRight size={18} />
        </a>
      </div>
    </header>
  );
}
