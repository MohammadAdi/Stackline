"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { ArrowRight, UserRoundPlus, X, LoaderCircle } from "lucide-react";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type Audience } from "@/config/site";
import { fields, formCopy as copy } from "@/data/forms";
import { Challenge } from "./Challenge";
import {
  schemas,
  MAX_BYTES,
  consentVersion,
  type Inquiry,
} from "@/lib/validations/inquiry";

const Open = createContext<(kind: Audience) => void>(() => {});
export function Forms({
  children,
  siteKey,
}: {
  children: React.ReactNode;
  siteKey: string | null;
}) {
  const [kind, setKind] = useState<Audience | null>(null);
  return (
    <Open.Provider value={setKind}>
      {children}
      {kind && (
        <InquiryDialog
          kind={kind}
          siteKey={siteKey}
          close={() => setKind(null)}
        />
      )}
    </Open.Provider>
  );
}
export function Trigger({
  kind,
  secondary,
  children,
}: {
  kind: Audience;
  secondary?: boolean;
  children: React.ReactNode;
}) {
  const open = useContext(Open);
  return (
    <button
      className={"btn " + (secondary ? "secondary" : "primary")}
      aria-haspopup="dialog"
      onClick={() => open(kind)}
    >
      {secondary && <UserRoundPlus size={19} />} {children}{" "}
      {!secondary && <ArrowRight size={19} />}
    </button>
  );
}
function InquiryDialog({
  kind,
  siteKey,
  close: unmount,
}: {
  kind: Audience;
  siteKey: string | null;
  close: () => void;
}) {
  const live = !!siteKey;
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const trap = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  function close() {
    dialog.current?.close();
    unmount();
  }
  const [result, setResult] = useState<
    "checked" | "received" | "error" | "size" | "limit" | "duplicate" | null
  >(null);
  const { register, handleSubmit, getFieldState, formState } = useForm<Inquiry>(
    { resolver: zodResolver(schemas[kind]) },
  );
  const { isSubmitting } = formState;
  const consent = getFieldState("consent", formState).error;
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  async function onValid(data: Inquiry) {
    const body = JSON.stringify({
      data,
      version: consentVersion,
      token,
      website: trap.current?.value ?? "",
    });
    if (new TextEncoder().encode(body).length > MAX_BYTES) {
      setResult("size");
      return;
    }
    if (!live) {
      setResult("checked");
      return;
    }
    try {
      const response = await fetch("/api/inquiries/" + kind, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Stacklane-Form": "1",
        },
        credentials: "omit",
        redirect: "error",
        cache: "no-store",
        signal: AbortSignal.timeout(19000),
        body,
      });
      setResult(
        response.status === 204
          ? "received"
          : response.status === 429
            ? "limit"
            : response.status === 409
              ? "duplicate"
              : "error",
      );
    } catch {
      setResult("error");
    } finally {
      setToken("");
      setAttempt((n) => n + 1);
    }
  }
  return (
    <dialog
      aria-labelledby="form-title"
      ref={dialog}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="dialog-heading">
        <h2 id="form-title">{copy[kind].title}</h2>
        <button
          type="button"
          aria-label="Close form"
          className="close"
          onClick={close}
        >
          <X size={21} />
        </button>
      </div>
      <div className="dialog-body">
        <p>{copy[kind].intro}</p>
        {!live && <p className="preview">{copy.preview}</p>}
        {result === "received" ? (
          <p role="status" className="preview">
            {copy.received}
          </p>
        ) : (
          <form
            method="dialog"
            aria-busy={isSubmitting}
            onSubmit={handleSubmit(onValid)}
            onChange={() => setResult(null)}
            noValidate
            autoComplete="off"
          >
            <div aria-hidden="true" className="sr-only">
              <input
                type="text"
                tabIndex={-1}
                name="website"
                aria-label="Leave empty"
                ref={trap}
                autoComplete="off"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-x-5 gap-y-4">
              {fields[kind].map(
                ({
                  key,
                  label,
                  type,
                  optional,
                  options,
                  hint,
                  wide,
                  placeholder,
                }) => {
                  const field = key as FieldPath<Inquiry>;
                  const error = getFieldState(field, formState).error;
                  const props = {
                    ...register(field),
                    id: key,
                    required: !optional,
                    "aria-invalid": !!error,
                    "aria-describedby":
                      [hint && key + "-hint", error && key + "-error"]
                        .filter(Boolean)
                        .join(" ") || undefined,
                  };
                  return (
                    <div className={wide ? "sm:col-span-2" : ""} key={key}>
                      <label htmlFor={key}>
                        {label}
                        {optional ? (
                          " (optional)"
                        ) : (
                          <span aria-hidden="true"> *</span>
                        )}
                      </label>
                      {options ? (
                        <select {...props}>
                          <option value="">Select an option</option>
                          {options.map((v) => (
                            <option key={v}>{v}</option>
                          ))}
                        </select>
                      ) : type === "textarea" ? (
                        <textarea rows={3} {...props} />
                      ) : (
                        <input
                          type={type || "text"}
                          placeholder={placeholder}
                          step={key === "years" ? 0.1 : undefined}
                          {...props}
                        />
                      )}
                      {hint && (
                        <p id={key + "-hint"} className="text-sm mt-1">
                          {hint}
                        </p>
                      )}
                      {key === "cv" && (
                        <p className="text-sm">
                          Use a restricted HTTPS link from Google Drive, Docs,
                          OneDrive or Dropbox. Keep access private.
                        </p>
                      )}
                      {error && (
                        <p className="error" id={key + "-error"}>
                          {error.message}
                        </p>
                      )}
                    </div>
                  );
                },
              )}
            </div>
            {kind === "talent" && (
              <div className="mt-4">
                <label className="consent">
                  <input
                    type="checkbox"
                    required
                    {...register("consent")}
                    aria-invalid={!!consent}
                    aria-describedby={consent ? "consent-error" : undefined}
                  />
                  <span>
                    {copy.consent}{" "}
                    <a href="/privacy" target="_blank" rel="noopener">
                      Privacy Policy
                    </a>
                    .
                  </span>
                </label>
                {consent && (
                  <p className="error" id="consent-error">
                    {consent.message}
                  </p>
                )}
                <label className="consent">
                  <input type="checkbox" {...register("opportunities")} />
                  Notify me about future job opportunities (optional).
                </label>
                <label className="consent">
                  <input type="checkbox" {...register("marketing")} />
                  Send me marketing communications (optional).
                </label>
              </div>
            )}
            {siteKey && (
              <Challenge
                key={attempt}
                siteKey={siteKey}
                kind={kind}
                onToken={setToken}
              />
            )}
            <p
              role="status"
              aria-live="polite"
              className={result === "error" ? "error" : "text-teal-dark"}
            >
              {result && copy[result]}
            </p>
            <button
              type="submit"
              disabled={isSubmitting || (live && !token)}
              className="btn primary w-full mt-5"
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle className="animate-spin" />
                  Sending…
                </>
              ) : live ? (
                copy[kind].action
              ) : (
                "Check Details"
              )}{" "}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
