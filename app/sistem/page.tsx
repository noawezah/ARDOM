import { Palette } from "./palette";
import { GridDemo } from "./grid";
import { SupportButton } from "@/components/support";
import { More, Rows } from "@/components/craft";
import { upcoming } from "@/lib/directory";
import { Plus } from "lucide-react";

export const metadata = { title: "Sistem de design" };
export default function System() {
  return (
    <article className="shell guide">
      <div className="block">
        <p className="eyebrow">ARDOM · Masa de lucru</p>
        <h1>Sistem de design</h1>
        <p>
          Identitatea asociației pentru pagini de informare, proiecte și
          campanii. Încearcă grila, copiază culorile sau testează componentele
          folosite pe site.
        </p>
      </div>
      <GridDemo />
      <section>
        <h2>Culori</h2>
        <p>Selectează o culoare pentru a copia codul HEX.</p>
        <Palette />
      </section>
      <section className="split">
        <div>
          <h2>Tipografie</h2>
          <p>Nunito Black pentru titluri. Manrope pentru texte și comenzi.</p>
        </div>
        <div>
          <h2>Facem loc pentru joacă.</h2>
          <p className="overline mt-5">
            Asociația pentru Respectarea Drepturilor Omului
          </p>
          <p>Ă Â Î Ș Ț · ă â î ș ț · 0123456789</p>
          <p className="note">Note de subsol, surse și legende.</p>
        </div>
      </section>
      <section className="split">
        <div>
          <h2>Acțiuni</h2>
          <p>
            Acțiunea principală deschide opțiunile de sponsorizare. Roșu
            marchează donația individuală.
          </p>
        </div>
        <div>
          <div className="flex flex-wrap gap-3">
            <SupportButton tone="blue" />
            <SupportButton tone="red" kind="person" />
            <SupportButton tone="outline" kind="person" />
          </div>
          <More href="/form/contact">Contactează ARDOM</More>
        </div>
      </section>
      <section className="split">
        <h2>Proiecte și detalii</h2>
        <div>
          <Rows items={upcoming} />
          <details className="mt-6">
            <summary>
              Ce face o companie interesată?
              <Plus />
            </summary>
            <p>
              Poate descărca fișa proiectului sau poate discuta cu echipa ARDOM
              despre sprijinul necesar.
            </p>
          </details>
        </div>
      </section>
    </article>
  );
}
