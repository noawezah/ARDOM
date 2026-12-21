"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { Wordmark } from "./identity";
import { SupportButton } from "./support";
import { primary, established, upcoming, create } from "@/lib/directory";
type Sheet = "projects" | "menu" | null;
export function Navigation() {
  const path = usePathname();
  const [sheet, setSheet] = useState<Sheet>(null);
  const trigger = useRef<HTMLButtonElement | null>(null),
    header = useRef<HTMLElement>(null);
  useEffect(() => {
    setSheet(null);
  }, [path]);
  useEffect(() => {
    if (!sheet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSheet(null);
        trigger.current?.focus();
      }
    };
    const leave = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setSheet(null);
    };
    const resize = () => {
      setSheet(null);
    };
    const wide = matchMedia("(min-width: 1030px)");
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", leave);
    document.addEventListener("focusin", leave);
    wide.addEventListener("change", resize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", leave);
      document.removeEventListener("focusin", leave);
      wide.removeEventListener("change", resize);
    };
  }, [sheet]);
  const toggle = (s: Sheet) => (e: React.MouseEvent<HTMLButtonElement>) => {
    trigger.current = e.currentTarget;
    setSheet(sheet === s ? null : s);
  };
  const search = (
    <Link className="icon-btn" href="/search/node" aria-label="Caută în site">
      <Search size={21} />
    </Link>
  );
  return (
    <header
      className="site-header"
      ref={header}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a,.button")) setSheet(null);
      }}
    >
      <div className="shell bar">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Navigare principală">
          {primary.map(([url, label]) =>
            url === "/proiecte" ? (
              <div key={url}>
                <button
                  aria-expanded={sheet === "projects"}
                  aria-controls={
                    sheet === "projects" ? "projects-panel" : undefined
                  }
                  onClick={toggle("projects")}
                >
                  {label}
                  <ChevronDown size={16} />
                </button>
                {sheet === "projects" && (
                  <div className="foldout" id="projects-panel">
                    <div className="shell split">
                      <div>
                        <p className="eyebrow">Proiecte în pregătire</p>
                        {upcoming.map(([href, t]) => (
                          <Link key={href} href={href}>
                            {t}
                            <ArrowUpRight />
                          </Link>
                        ))}
                      </div>
                      <div>
                        <p className="eyebrow">Activitatea ARDOM</p>
                        {[
                          established[0],
                          ["/proiecte", "Toate proiectele"],
                        ].map(([href, t]) => (
                          <Link key={href} href={href}>
                            {t}
                            <ArrowUpRight />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={url}
                aria-current={path === url ? "page" : undefined}
                href={url}
              >
                {label}
              </Link>
            ),
          )}
          {search}
        </nav>
        <SupportButton
          kind="person"
          tone="red"
          project={path === create ? "create-and-belong" : "grow-together"}
        />
        <button
          className="icon-btn menu-toggle"
          aria-label={sheet === "menu" ? "Închide meniul" : "Deschide meniul"}
          aria-expanded={sheet === "menu"}
          aria-controls={sheet === "menu" ? "phone-menu" : undefined}
          onClick={toggle("menu")}
        >
          {sheet === "menu" ? <X /> : <Menu />}
        </button>
      </div>
      {sheet === "menu" && (
        <nav id="phone-menu" className="foldout" aria-label="Navigare mobilă">
          <div className="shell">
            {[...primary, ["/search/node", "Caută în site"]].map(
              ([href, t]) => (
                <Link key={href} href={href}>
                  {t}
                  {href === "/search/node" ? <Search /> : <ArrowUpRight />}
                </Link>
              ),
            )}
            <p className="eyebrow">Proiecte în pregătire</p>
            {upcoming.map(([href, t]) => (
              <Link key={href} href={href}>
                {t}
                <ArrowUpRight />
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
