"use client";
import Script from "next/script";
import { useState, useEffect, useRef } from "react";
import type { Audience } from "@/config/site";
declare global {
  interface Window {
    turnstile?: {
      render: (node: HTMLElement, params: Record<string, unknown>) => string;
      remove: (id: string) => void;
    };
  }
}
export function Challenge({
  siteKey,
  kind,
  onToken,
}: {
  siteKey: string;
  kind: Audience;
  onToken: (token: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    const api = window.turnstile;
    if (!ready || !api || !ref.current) return;
    const fail = () => {
      onToken("");
      setError(true);
    };
    try {
      const id = api.render(ref.current, {
        sitekey: siteKey,
        action: kind,
        size: "flexible",
        callback: (token: string) => {
          onToken(token);
          setError(false);
        },
        "expired-callback": fail,
        "error-callback": fail,
      });
      return () => api.remove(id);
    } catch {
      fail();
    }
  }, [ready, kind, siteKey, onToken]);
  return (
    <div className="mt-4">
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setReady(true)}
        onError={() => setError(true)}
      />
      <div ref={ref} />
      {error && (
        <p role="alert" className="error">
          Verification unavailable. Please reopen the form.
        </p>
      )}
    </div>
  );
}
