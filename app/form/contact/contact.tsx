"use client";
import { contact } from "@/lib/projects";
import { useState, useEffect } from "react";
import { Mail } from "lucide-react";
export default function Contact() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [draft, setDraft] = useState("");
  return (
    <form
      autoComplete="on"
      className="contact-form"
      onChange={() => setDraft("")}
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const name = form.get("name"),
          email = form.get("email"),
          subject = String(form.get("subject")).trim(),
          body =
            String(form.get("message")).trim() + "\n\n" + name + "\n" + email;
        if (!subject || !String(form.get("message")).trim()) return;
        setDraft(subject + "\n\n" + body);
        window.location.href =
          "mailto:" +
          contact +
          "?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(body);
      }}
    >
      <h2>Scrie echipei</h2>
      <fieldset disabled={!ready}>
        <legend className="sr-only">Pregătește un e-mail</legend>
        <label className="field">
          Nume
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            pattern=".*\S.*"
          />
        </label>
        <label className="field">
          E-mail pentru răspuns
          <input
            name="email"
            autoComplete="email"
            type="email"
            required
            maxLength={120}
          />
        </label>
        <label className="field">
          Subiect
          <input name="subject" required maxLength={96} pattern=".*\S.*" />
        </label>
        <label className="field">
          Mesaj
          <textarea
            name="message"
            rows={5}
            required
            maxLength={900}
            onChange={(e) =>
              e.target.setCustomValidity(
                e.target.value.trim()
                  ? ""
                  : "Scrie un mesaj înainte de a continua.",
              )
            }
          />
        </label>
        <p className="note">
          Nu include date medicale sau documente personale. Câmpurile pregătesc
          un mesaj local. Vei decide dacă îl trimiți din aplicația ta de e-mail.{" "}
          <a className="archive-link" href="/confidentialitate">
            Confidențialitate și GDPR
          </a>
        </p>
        <button className="button mt-5">
          <Mail size={18} />
          Deschide e-mailul
        </button>
      </fieldset>
      {draft && (
        <div role="status">
          <p className="mt-4">
            Dacă aplicația nu s-a deschis, copiază mesajul și trimite-l la{" "}
            {contact}.
          </p>
          <label className="field">
            Mesaj pregătit
            <textarea
              readOnly
              rows={5}
              value={draft}
              onFocus={(e) => e.target.select()}
            />
          </label>
        </div>
      )}
    </form>
  );
}
