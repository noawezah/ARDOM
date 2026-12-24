import records from "@/lib/archive.json";
import { ArrowUpRight, Plus } from "lucide-react";
import { More, Rows } from "./craft";
import { pro, stop } from "@/lib/directory";
import { contact } from "@/lib/projects";

export const getRecord = (path: string) => records.find((p) => p.path === path);
export const general = records.filter((p) => ![2, 4, 14].includes(p.n));
type Page = (typeof records)[number];
function Blocks({ blocks }: { blocks: Page["blocks"] }) {
  return (
    <>
      {blocks.map(({ text, type }, i) =>
        type === "h2" ? (
          <h2 key={i}>{text}</h2>
        ) : (
          <p
            key={i}
            className={type === "li" ? "bullet" : i === 0 ? "lead" : ""}
          >
            {text.includes("www.eeagrants.org") ? (
              <>
                {text.split("www.eeagrants.org")[0]}
                <a href="https://www.eeagrants.org">www.eeagrants.org</a>.
              </>
            ) : (
              text
            )}
          </p>
        ),
      )}
    </>
  );
}
export function ArchivePage({ page }: { page: Page }) {
  const { n, blocks, form, files } = page;
  const related = (
    [1, 2, 13].includes(n)
      ? [2, 13, 1]
      : [5, 6, 7, 14].includes(n)
        ? [14, 5, 6, 7]
        : [11, 12].includes(n)
          ? [11, 12]
          : [8, 9, 10].includes(n)
            ? [8, 9, 10, 14]
            : [2, 4]
  )
    .filter((id) => id !== n)
    .map((id) => records[id - 1]);
  return (
    <article className="shell split reading">
      <aside>
        <More href={n === 3 ? "/" : "/proiecte"}>
          {n === 3 ? "Acasă" : "Toate proiectele"}
        </More>
        <h1>{page.title}</h1>
        {n === 14 && (
          <p>Servicii integrate pentru victimele violenței domestice</p>
        )}
        {n === 3 && (
          <p>Organizație neguvernamentală independentă · Înființată în 2015</p>
        )}
        <nav aria-label="Pagini asociate">
          {related.map((item) => (
            <a key={item.path} href={item.path}>
              {item.n === 14 ? "STOP VIOLENȚEI" : item.title}
            </a>
          ))}
        </nav>
      </aside>
      <div className="prose">
        {n !== 3 && (
          <p className="notice">
            {[1, 12].includes(n)
              ? "Material de arhivă. Informațiile juridice pot fi depășite. Verifică regulile actuale cu autoritățile competente înainte de a lua o decizie."
              : form
                ? "Chestionar din arhiva STOP VIOLENȚEI. Disponibilitatea răspunsurilor depinde de organizator."
                : "Pagina păstrează descrierea din perioada proiectului. Pentru a afla ce servicii sunt disponibile acum, "}
            {![1, 12].includes(n) && !form && (
              <a href="/form/contact">contactează ARDOM.</a>
            )}
          </p>
        )}
        {form ? (
          <>
            <h2>Chestionar în Microsoft Forms</h2>
            <p>
              Doar dacă urmezi linkul, browserul contactează Microsoft Forms.
              Microsoft primește adresa IP și informații despre browser și poate
              folosi cookie-uri. Verifică scopul și organizatorul înainte să
              răspunzi. Evită datele care te pot identifica pe tine sau pe alte
              persoane.{" "}
              <a href="/confidentialitate#chestionare">Despre chestionare</a> ·{" "}
              <a
                rel="noreferrer"
                href="https://privacy.microsoft.com/ro-ro/privacystatement"
              >
                Politica Microsoft
              </a>
            </p>
            <a className="button mt-6" href={form} rel="noreferrer">
              Deschide chestionarul <ArrowUpRight size={18} />
            </a>
          </>
        ) : n === 12 ? (
          [
            ["uk", "Українська"],
            ["ro", "Română"],
            ["en", "English"],
          ].map(([lang, label]) => (
            <details key={lang} lang={lang}>
              <summary>
                {label}
                <Plus />
              </summary>
              <Blocks blocks={blocks.filter((b) => b.lang === lang)} />
            </details>
          ))
        ) : (
          <Blocks blocks={blocks} />
        )}
        {n === 14 && (
          <>
            <blockquote>Lucrăm împreună pentru o Europă incluzivă</blockquote>
            <h2>Chestionare</h2>
            <Rows items={related.map((p) => [p.path, p.title])} />
            <h2>Documentele proiectului</h2>
            <p>Documentele publice sunt găzduite în arhiva ARDOM.</p>
            <ul>
              {files.map((f) => (
                <li key={f.href}>
                  <a href={f.href} rel="nofollow">
                    {f.title} (PDF)
                  </a>
                </li>
              ))}
            </ul>
            <p>
              Pentru informații despre alte documente și evenimente,{" "}
              <a
                href={
                  "mailto:" +
                  contact +
                  "?subject=Arhiva%20STOP%20VIOLEN%C8%9AEI"
                }
              >
                scrie echipei
              </a>
              .
            </p>
          </>
        )}
        {[2, 13].includes(n) && (
          <>
            <h2>Ai nevoie de îndrumare?</h2>
            <p>
              Întreabă echipa despre disponibilitate și pașii următori. Te rugăm
              să nu trimiți documente confidențiale la primul contact.
            </p>
            <More href="/form/contact">Contactează ARDOM</More>
          </>
        )}
        {n === 11 && (
          <More href="/form/contact">Întreabă despre voluntariat</More>
        )}
        {n === 3 && (
          <Rows
            items={[
              [pro, "Centru Pro Bono"],
              [stop, "STOP VIOLENȚEI"],
            ]}
          />
        )}
      </div>
    </article>
  );
}
