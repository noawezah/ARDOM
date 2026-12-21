"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

const palette = [
  ["blue", "Cobalt", "Acțiune principală"],
  ["cream", "Hârtie", "Fundal"],
  ["gold", "Galben", "Misiune și proiecte"],
  ["red", "Roșu", "Donație individuală"],
  ["ink", "Cerneală", "Titluri și text"],
  ["lilac", "Liliachiu", "Campanii"],
  ["deep", "Indigo", "Text lung"],
  ["muted", "Ardezie", "Note și surse"],
];

export function Palette() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState("");
  useEffect(() => {
    const css = getComputedStyle(document.documentElement);
    const entries = palette.map(([token]) => [
      token,
      css
        .getPropertyValue("--" + token)
        .trim()
        .toUpperCase(),
    ]);
    setValues(Object.fromEntries(entries));
  }, []);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(""), 2300);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <div className="palette">
      {palette.map(([token, label, role]) => (
        <button
          type="button"
          className="swatch"
          key={token}

          onClick={async () => {
            try {
              await navigator.clipboard.writeText(values[token]);
              setCopied(token);
            } catch {
              setCopied("manual-" + token);
            }
          }}
        >
          <span className="sr-only">Copiază </span>
          <span
            className="paint"
            style={{ background: "var(--" + token + ")" }}
          >
            <span className="copy-icon">
              {copied === token ? <Check size={18} /> : <Copy size={17} />}
            </span>
          </span>
          <span className="name">{label}</span>
          <span className="hex">{values[token]}</span>
          <span className="use">
            {copied === token
              ? "Cod copiat"
              : copied === "manual-" + token
                ? "Copiază codul afișat"
                : role}
          </span>
        </button>
      ))}
      <span className="sr-only" role="status">
        {copied.startsWith("manual-")
          ? "Copiază codul afișat"
          : copied
            ? "Cod copiat"
            : ""}
      </span>
    </div>
  );
}
