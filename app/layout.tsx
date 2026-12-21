import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/nunito";
import "./system.css";
import "./site.css";
import "./proiecte/[slug]/brief.css";
import "./sistem/guide.css";
import { Wordmark } from "@/components/identity";
import { Navigation } from "@/components/navigation";
import { SupportProvider } from "@/components/support";
import { contact } from "@/lib/projects";
import { association, legal, primary } from "@/lib/directory";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: { default: "ARDOM · " + association, template: "%s · ARDOM" },
  description:
    "Promovăm drepturile omului, accesul la justiție și egalitatea de șanse prin educație, sprijin juridic și proiecte sociale.",
  robots: { index: false, follow: false },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro" data-scroll-behavior="smooth">
      <body id="sus">
        <a className="skip" href="#continut">
          Mergi la conținut
        </a>
        <SupportProvider>
          <Navigation />
          <main id="continut" tabIndex={-1}>
            {children}
          </main>
          <footer id="ardom-contact" className="ink-panel paper-edge">
            <div className="shell" id="contact">
              <div className="split footer-main">
                <div>
                  <Wordmark />
                  <p>{association}</p>
                  <p>CIF 34422468 · București, România</p>
                  <a className="email" href={"mailto:" + contact}>
                    {contact}
                    <ArrowUpRight size={20} />
                  </a>
                </div>
                <div className="foot-cols">
                  <nav aria-label="Asociația">
                    <h2>Asociația</h2>
                    {primary.map(([href, t]) => (
                      <Link key={href} href={href}>
                        {t}
                      </Link>
                    ))}
                  </nav>
                  <nav aria-label="Informații legale">
                    <h2>Informații legale</h2>
                    {legal.map(([href, t]) => (
                      <Link key={href} href={href}>
                        {t}
                      </Link>
                    ))}
                  </nav>
                </div>
              </div>
              <div className="foot-note">
                <p>
                  Pentru accesul la datele tale, rectificare sau ștergere, scrie
                  la{" "}
                  <a
                    href={
                      "mailto:" + contact + "?subject=Protec%C8%9Bia%20datelor"
                    }
                  >
                    {contact}
                  </a>
                  .{" "}
                  <Link href="/confidentialitate#drepturi">
                    Drepturile tale conform RGPD
                  </Link>
                </p>
                <a className="back-top" href="#sus">
                  Înapoi sus <ArrowUp size={17} />
                </a>
              </div>
              <div className="credits">
                <span>© 2026 ARDOM</span>
                <span>
                  Imagini ilustrative ·{" "}
                  <Link href="/termeni#imagini">Surse</Link>
                </span>
                <a
                  href="https://noawezah.ro"
                  className="maker"
                  aria-label="Design și dezvoltare de noawezah"
                >
                  <Image
                    src="/noawezah.svg"
                    width={112}
                    height={29}
                    loading="eager"
                    alt="noawezah"
                  />
                </a>
              </div>
            </div>
          </footer>
        </SupportProvider>
      </body>
    </html>
  );
}
