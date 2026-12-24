import { Mark, Snow, Star } from "./identity";
import { projects, contact } from "@/lib/projects";

const project = projects["grow-together"];
const examples = [
  "Mese adaptate, o zonă liniștită pentru pauze și spații de activități ușor de folosit.",
  "Jocuri educative, materiale tactile, hârtie, culori și instrumente pentru modelaj.",
  "Pregătire pentru lucrul cu copiii și schimburi de experiență cu specialiști.",
];

// The same print layout is used for the sponsor download and for printing the project page.
export function CompanyBrief() {
  return (
    <section className="print-brief">
      <div className="sheet-head">
        <span className="wordmark">
          <Mark />
        </span>
        <span>
          Asociația pentru Respectarea Drepturilor Omului
          <br />
          Fișă pentru companii · Decembrie 2026
        </span>
      </div>
      <div className="sheet-photo">
        <div>
          <span className="eyebrow">
            <Snow />
            Campania de Crăciun
          </span>
          <h1>
            Centru de zi
            <br />
            <em>Respiro</em>
          </h1>
          <p>Un centru de zi pentru joacă, învățare și prietenie</p>
        </div>
      </div>
      <div className="sheet-intro">
        <div>
          <span className="eyebrow">Proiect în dezvoltare</span>
          <h2>
            Facem loc <em>pentru joacă.</em>
          </h2>
        </div>
        <p>
          Ne propunem să începem cu aproximativ <strong>20 de copii</strong>.
          Copiii vor putea învăța prin joc, participa la ateliere și primi
          sprijin individual. Pentru părinți, un program de zi înseamnă timp
          pentru muncă sau studii.
        </p>
      </div>
      <div className="sheet-body">
        <h2>
          Ce poate susține <em>compania ta</em>
        </h2>
        {project.support.map((label, i) => (
          <div className="sheet-need" key={label}>
            <h3>
              <Star />
              {label}
            </h3>
            <p>{examples[i]}</p>
          </div>
        ))}
        <p className="sheet-status">
          <strong>Unde suntem acum</strong> · Pregătim proiectul și căutăm
          parteneri. Pentru a deschide centrul avem nevoie de un spațiu
          accesibil, de o echipă, de finanțare și de aprobările necesare.
          Centrul nu este încă deschis.
        </p>
      </div>
      <div className="sheet-contact">
        <h2>
          Hai să discutăm <em>despre sprijin.</em>
        </h2>
        <div>
          <p>
            Scrie-ne pentru bugetul estimat, nevoile prioritare și pașii pentru
            sponsorizare.
          </p>
          <a
            href={
              "mailto:" +
              contact +
              "?subject=Sponsorizare%20" +
              encodeURIComponent(project.name)
            }
          >
            {contact} ↗
          </a>
        </div>
      </div>
      <div className="sheet-foot">
        <a href="https://ardom.ro/">ardom.ro</a>
        <a href="https://www.pexels.com/photo/man-and-child-making-a-clay-pot-18776176/">
          Fotografie ilustrativă · igovar / Pexels
        </a>
      </div>
    </section>
  );
}
