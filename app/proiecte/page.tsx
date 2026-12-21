import { Motion } from "@/components/motion";
import { Rows, More } from "@/components/craft";
import { upcoming, established } from "@/lib/directory";
export const metadata = { title: "Proiecte" };
export default function Projects() {
  return (
    <div className="shell block">
      <Motion />
      <div className="split">
        <div>
          <p className="eyebrow">Asociația ARDOM</p>
          <h1>Proiecte</h1>
          <p>
            Derulăm programe de consiliere, îndrumare și asistență pentru
            persoane aflate în dificultate. Lucrăm cu instituții publice
            specializate și cu parteneri privați care pot oferi finanțare,
            programe de practică, stagii sau locuri de muncă.
          </p>
          <More href="/#implica-te">Propune un parteneriat</More>
        </div>
        <div>
          <p className="eyebrow">În pregătire · Căutăm parteneri</p>
          <Rows items={upcoming} />
          <p className="eyebrow upcoming">Programe și arhivă</p>
          <Rows items={established} />
          <p className="note mt-5">
            Pentru informații despre „18+. Tinerii ieșiți din sistem”,{" "}
            <a
              className="archive-link"
              href="mailto:contact@ardom.ro?subject=Proiectul%2018%2B"
            >
              scrie-ne
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
