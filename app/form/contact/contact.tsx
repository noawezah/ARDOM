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
      autoComplete="off"
      onReset={(e) => {
        setDraft("");
        e.currentTarget.querySelector("textarea")?.setCustomValidity("");
      }}
      className="contact-form"
      onChange={() => setDraft("")}
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const name = String(form.get("name")).trim(),
          email = String(form.get("email")).trim(),
          subject = String(form.get("subject")).trim(),
          message = String(form.get("message")).trim();
        if (!subject || !message) return;
        const signature = [name, email].filter(Boolean).join("\n");
        const body = signature ? message + "\n\n" + signature : message;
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
      <p className="note" id="contact-privacy">
        Pregătești un e-mail pe dispozitivul tău. ARDOM primește mesajul și
        adresa expeditorului doar dacă îl trimiți din aplicația de e-mail. Nu
        include date medicale, acte, informații despre copii sau detalii care
        pot identifica o victimă.{" "}
        <a className="archive-link" href="/confidentialitate#mesaje">
          Cum folosim mesajele
        </a>
      </p>
      <fieldset disabled={!ready} aria-describedby="contact-privacy">
        <legend className="sr-only">Pregătește un e-mail</legend>
        <label className="field">
          Nume (opțional)
          <input name="name" autoComplete="off" maxLength={100} />
        </label>
        <label className="field">
          Alt e-mail pentru răspuns (opțional)
          <input name="email" autoComplete="off" type="email" maxLength={120} />
        </label>
        <label className="field">
          Subiect (obligatoriu)
          <input name="subject" required maxLength={96} pattern=".*\S.*" />
        </label>
        <label className="field">
          Mesaj (obligatoriu)
          <textarea
            name="message"
            rows={5}
            spellCheck={false}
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
        <div className="actions">
          <button className="button">
            <Mail size={18} />
            Deschide e-mailul
          </button>
          <button type="reset" className="text-link">
            Golește câmpurile
          </button>
        </div>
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
