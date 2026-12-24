"use client";

import {
  createContext,
  useContext,
  useState,
  useRef,
  type ReactNode,
} from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Heart,
  X,
  Mail,
  Download,
} from "lucide-react";
import {
  contact,
  featured,
  companyBriefUrl,
  projectList,
  projects,
  type ProjectId,
} from "@/lib/projects";

type Kind = "company" | "person";
type Open = (kind: Kind, id: ProjectId) => void;
const SupportContext = createContext<Open | null>(null);

export function SupportButton({
  kind = "company",
  project = featured,
  tone = "blue",
  children,
  className = "",
}: {
  kind?: Kind;
  project?: ProjectId;
  tone?: "gold" | "red" | "outline" | "blue" | "pine";
  children?: ReactNode;
  className?: string;
}) {
  const open = useContext(SupportContext);
  if (!open) throw new Error("Missing SupportProvider");
  const personal = kind === "person";
  return (
    <button
      type="button"
      className={"button " + tone + " " + className}
      onClick={() => open(kind, project)}
      aria-haspopup="dialog"
    >
      {personal && <Heart size={19} strokeWidth={2} aria-hidden />}
      {children ?? (personal ? "Donează" : "Sponsorizează")}
      {!personal && <ArrowUpRight size={20} aria-hidden />}
    </button>
  );
}

async function copyText(value: string) {
  if (!navigator.clipboard) throw new Error("Clipboard unavailable");
  await navigator.clipboard.writeText(value);
}

export function SupportProvider({ children }: { children: ReactNode }) {
  const modal = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [kind, setKind] = useState<Kind>("company");
  const [id, setId] = useState<ProjectId>(featured);
  const [need, setNeed] = useState("");
  const [copy, setCopy] = useState<"idle" | "success" | "manual">("idle");
  const open: Open = (who, project) => {
    setId(project);
    setKind(who);
    setNeed("");
    setCopy("idle");
    modal.current?.showModal();
    modal.current?.scrollTo(0, 0);
    title.current?.focus({ preventScroll: true });
  };
  const company = kind === "company";
  const project = projects[id];
  const subject =
    (company ? "Sponsorizare" : "Donație") + " pentru " + project.name;
  const body = [
    "Bună ziua,",
    "",
    company
      ? "Compania noastră dorește să sprijine proiectul " + project.name + "."
      : "Aș dori să fac o donație pentru proiectul " + project.name + ".",
    ...(need ? ["Ne interesează în special " + need.toLowerCase() + "."] : []),
    company
      ? "Ne puteți trimite nevoile prioritare, bugetul estimat și pașii pentru o sponsorizare?"
      : "Îmi puteți trimite modalitățile de donație disponibile pentru acest proiect?",
    "",
    company ? "Vă mulțumim!" : "Vă mulțumesc!",
  ].join("\r\n");
  const mailto =
    "mailto:" +
    contact +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);

  return (
    <SupportContext.Provider value={open}>
      {children}
      <dialog
        className="support"
        ref={modal}
        aria-labelledby="dialog-title"
        aria-describedby="mail-note"
        onClick={(event) => {
          if (event.currentTarget === event.target) modal.current?.close();
        }}
      >
        <div className="dialog-content">
          <div className="dialog-head">
            <span className="eyebrow">Susține ARDOM</span>
            <button
              type="button"
              className="icon-btn"
              onClick={() => modal.current?.close()}
              aria-label="Închide"
            >
              <X />
            </button>
          </div>
          <h2 tabIndex={-1} id="dialog-title" ref={title}>
            {company ? "Sponsorizare" : "Donație individuală"}
          </h2>
          <div role="group" aria-label="Cine contribuie?" className="switcher">
            {(["company", "person"] as const).map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={kind === item}
                onClick={() => {
                  setKind(item);
                  setNeed("");
                  setCopy("idle");
                }}
              >
                {item === "company" ? "Companie" : "Persoană fizică"}
              </button>
            ))}
          </div>
          <label className="field">
            Proiect
            <select
              value={id}
              onChange={(event) => {
                setId(event.target.value as ProjectId);
                setNeed("");
                setCopy("idle");
              }}
            >
              {projectList.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.id === "create-and-belong"
                    ? "Ateliere Respiro"
                    : item.name}
                </option>
              ))}
            </select>
          </label>
          <p className="field-hint">
            {id === "create-and-belong" ? project.name : project.category} · În
            dezvoltare
          </p>
          {company && (
            <label className="field">
              Ce ați dori să susțineți?
              <select
                value={need}
                onChange={(event) => {
                  setNeed(event.target.value);
                  setCopy("idle");
                }}
              >
                <option value="">Alegem împreună cu ARDOM</option>
                {project.support.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          )}
          {company && id === "grow-together" && (
            <a className="text-link brief-link" download href={companyBriefUrl}>
              <Download size={17} aria-hidden />
              Descarcă fișa proiectului (PDF)
            </a>
          )}
          <p className="dialog-note" id="mail-note">
            {company
              ? "Solicită bugetul și pașii pentru sponsorizare."
              : "Solicită detaliile pentru donație."}{" "}
            Poți edita mesajul în aplicația de e-mail înainte de trimitere. Nu
            se face nicio plată pe site. Nu trimite date de card sau acte
            personale.{" "}
            <a
              className="archive-link"
              href="/confidentialitate"
              onClick={() => modal.current?.close()}
            >
              Confidențialitate
            </a>
          </p>
          <a className="button blue" href={mailto}>
            <Mail size={18} aria-hidden />
            Deschide e-mailul
            <ArrowUpRight size={18} aria-hidden />
          </a>
          <button
            type="button"
            className="copy-link"
            onClick={async () => {
              try {
                await copyText(contact);
                setCopy("success");
              } catch {
                setCopy("manual");
              }
            }}
          >
            {copy === "success" ? (
              <Check size={17} aria-hidden />
            ) : (
              <Copy size={17} aria-hidden />
            )}
            {copy === "success" ? "Adresă copiată" : contact}
          </button>
          <span className="sr-only" role="status">
            {copy === "success" ? "Adresă copiată" : ""}
          </span>
          {copy === "manual" && (
            <p className="field-hint" role="status">
              Copiază manual adresa <strong>{contact}</strong>
            </p>
          )}
        </div>
      </dialog>
    </SupportContext.Provider>
  );
}
