import { site } from "@/config/site";
import { live } from "@/lib/services/config";
import { consentVersion } from "@/lib/validations/inquiry";
export const metadata = { title: "Privacy Policy | " + site.name };
export default function Privacy() {
  const contact =
    live?.PRIVACY_EMAIL || process.env.PRIVACY_EMAIL || site.email;
  return (
    <main id="main" className="wrap section policy">
      <p className="eyebrow">
        {site.name} · Version {consentVersion}
      </p>
      <h1>Privacy Policy</h1>
      <p>
        {site.founder} independently operates {site.name} and handles
        recruitment privacy requests.
      </p>
      {!live && (
        <p className="preview">
          Preview only. Use fictional details. No information from either form
          leaves your browser or is saved by this application. Closing a form
          clears its entries. The hosting service may process connection
          information to deliver and protect the site.
        </p>
      )}
      <h2>How live recruitment works</h2>
      <p>
        We use your contact details and company hiring needs to respond to
        inquiries. We use candidate contact information, experience, skills,
        work preferences, availability, LinkedIn profile, optional salary and
        private CV link to assess suitable roles and arrange discussions. We do
        not download CV links automatically. Please do not include identity
        documents or sensitive information unrelated to recruitment.
      </p>
      <p>
        Joining is free and does not guarantee employment. Processing for
        recruitment requires your consent. Future job notifications and
        marketing each require a separate choice. We record the scope, time and
        version of your choices. We ask for separate permission before sharing
        an identifiable profile with any employer.
      </p>
      <h2>Access and retention</h2>
      <p>
        Live processing uses restricted recruitment storage, Cloudflare
        Turnstile for bot detection and short-lived pseudonymous counters for
        abuse prevention. Providers may process data outside Indonesia. Access
        is limited to authorized recruitment personnel and contracted
        processors. We require encryption in transit and at rest.
      </p>
      <p>
        Our proposed retention limit is 12 months from submission for
        recruitment records and consent choices, or earlier on withdrawal or
        deletion request unless retention is legally required. We stop optional
        contact on withdrawal. Security counters expire after the configured
        window (normally 15 minutes). Application security logs have a 30-day
        maximum. Retention, provider locations and deletion arrangements must be
        verified before launch.
      </p>
      <h2>Access, corrections, deletion and withdrawal</h2>
      <p>
        To request a copy, correct or delete data, withdraw consent or stop
        specific communications,{" "}
        {contact ? (
          <a href={"mailto:" + contact}>email the privacy contact</a>
        ) : (
          "contact the founder through the conversation where you received this link"
        )}
        . State the request and the email used on the form. We verify your
        identity before acting. Do not send passwords, CVs or identity documents
        with the initial request.
      </p>
      <a href="/">Return to {site.name}</a>
    </main>
  );
}
