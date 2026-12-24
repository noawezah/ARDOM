import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { type ReactNode } from "react";
export function Craft({
  name,
}: {
  name: "inima" | "stea" | "pensula" | "iepure";
}) {
  return (
    <span aria-hidden="true" className={"craft " + name}>
      <span>
        <Image
          unoptimized
          src={"/art/" + name + ".webp"}
          alt=""
          width={name === "iepure" ? 450 : 520}
          height={name === "iepure" ? 653 : 520}
          loading="eager"
        />
      </span>
    </span>
  );
}
export function Table({
  children,
  rabbit = false,
}: {
  children: ReactNode;
  rabbit?: boolean;
}) {
  return (
    <section className="cover">
      <div className="tabletop">
        <div className="objects">
          <Craft name={rabbit ? "iepure" : "inima"} />
          <Craft name="stea" />
          <Craft name="pensula" />
          <svg aria-hidden className="scribble" viewBox="0 0 174 100">
            <path
              d="M2 62Q168 -30 77 40T129 41Q180 17 141 56T170 72"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              filter="url(#chalk)"
            />
          </svg>
          <svg className="chalk" width="0" height="0" aria-hidden>
            <defs>
              <filter id="chalk" x="-10%" y="-30%" width="120%" height="160%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency=".48"
                  numOctaves="3"
                  result="rough"
                />
                <feDisplacementMap in="SourceGraphic" in2="rough" scale="10" />
              </filter>
            </defs>
          </svg>
        </div>
        <div className="cover-inner">{children}</div>
      </div>
    </section>
  );
}
export function Underline({ children }: { children: ReactNode }) {
  return (
    <span className="under">
      {children}
      <svg aria-hidden viewBox="0 0 300 30" preserveAspectRatio="none">
        <path
          fill="currentColor"
          filter="url(#chalk)"
          d="M2 20Q118 -12 299 15L298 26Q144 1 4 29ZM20 16Q180 -11 288 14Q165 -4 20 20"
        />
      </svg>
    </span>
  );
}
export function Rows({ items }: { items: string[][] }) {
  return (
    <div className="rows list-reveal">
      {items.map(([href, t, s]) => (
        <Link className="row" href={href} key={href}>
          <span className="row-inner">
            <span>
              {t}
              {s && <small>{s}</small>}
            </span>
            <ArrowRight aria-hidden />
          </span>
        </Link>
      ))}
    </div>
  );
}
export function More({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link className="text-link" href={href}>
      {children}
      <ArrowUpRight size={19} />
    </Link>
  );
}
