import { ArrowUpRight, Download, Plus } from "lucide-react";
import { companyBriefUrl, projects, type Project } from "@/lib/projects";
import { Table, Underline, More } from "./craft";
import { SupportButton } from "./support";
import Gallery from "./gallery";
import type { ReactNode } from "react";
import together from "@/lib/grow-together.json";
import studio from "@/lib/create-and-belong.json";

function Text({ parts }: { parts: { text: string; href: string }[] }) {
  return (
    <>
      {parts.map(({ text, href }, i) =>
        href ? (
          <a key={i} href={href}>
            {text}
          </a>
        ) : (
          text
        ),
      )}
    </>
  );
}
function Items({
  items,
}: {
  items: (typeof together.sections)[number]["items"];
}) {
  return (
    <>
      {items.map(({ label, type, parts }, index) => {
        const value = <Text parts={parts} />;
        if (type === "activity")
          return (
            <details key={label}>
              <summary>
                {label}
                <Plus />
              </summary>
              <p>{value}</p>
            </details>
          );
        if (type === "quote")
          return <blockquote key={index}>{value}</blockquote>;
        if (type === "data")
          return (
            <p className="fact" key={label}>
              <b>{label}</b> {value}
            </p>
          );
        if (type === "li")
          return (
            <p className="bullet" key={index}>
              {value}
            </p>
          );
        return (
          <p className={type} key={index}>
            {value}
          </p>
        );
      })}
    </>
  );
}
export function ProjectBody({
  project,
  children,
}: {
  project: Project;
  children?: ReactNode;
}) {
  const grow = project.id === "grow-together",
    brief = grow ? together : studio;
  const [intro, context, ...rest] = brief.sections;
  const sources = rest.pop()!,
    contact = rest.pop()!;
  const actions = (
    <div className="actions">
      <SupportButton project={project.id} tone="blue" />
      <SupportButton kind="person" project={project.id} tone="outline" />
    </div>
  );
  return (
    <article className="story">
      {children}
      <Table rabbit={grow}>
        <p className="overline">{project.name} · Proiect în dezvoltare</p>
        <h1>
          Facem loc
          <br />
          pentru <Underline>{grow ? "joacă." : "artă."}</Underline>
        </h1>
        <p className="cover-intro">{brief.lead}</p>
        {actions}
        {grow && (
          <a
            href={companyBriefUrl}
            className="text-link intro-download"
            download
          >
            <Download size={18} /> Fișa pentru companii (PDF)
          </a>
        )}
      </Table>
      <div className="story-band paper-edge">
        <div className="shell split">
          <div>
            <p className="eyebrow">{project.category} · Căutăm parteneri</p>
            <h2>{project.name}</h2>
            <p>{project.pilot}</p>
            <p>{project.status}</p>
          </div>
          <Gallery images={project.images} />
        </div>
      </div>
      <div className="shell reading split">
        <aside>
          <More href="/proiecte">Toate proiectele</More>
          <h2>{project.name}</h2>
          <nav aria-label="În acest proiect">
            <a href="#propunere">Despre proiect</a>
            <a href="#program">{grow ? "Activități" : "Ateliere"}</a>
            <a href="#detalii">Întrebări despre proiect</a>
            <a href="#implicare">Cum te poți implica</a>
            <a href="#surse">Surse și imagini</a>
          </nav>
        </aside>
        <div className="prose">
          <div id="propunere">
            <Items items={intro.items} />
          </div>
          {rest
            .filter((s) => s.items[0].type === "activity")
            .map((s) => (
              <section key={s.title} id="program">
                <h2>{s.title}</h2>
                <Items items={s.items} />
              </section>
            ))}
          {rest
            .filter((s) => /^(Cum ar|O zi)/.test(s.title))
            .map((s) => (
              <section key={s.title}>
                <h2>{s.title}</h2>
                <Items items={s.items} />
              </section>
            ))}
          <section id="detalii">
            <h2>Întrebări despre proiect</h2>
            {rest
              .filter(
                (s) =>
                  s.items[0].type !== "activity" &&
                  !/^(Cum ar|O zi)/.test(s.title),
              )
              .concat(context)
              .map((s) => (
                <details key={s.title}>
                  <summary>
                    {s.title}
                    <Plus />
                  </summary>
                  <Items items={s.items} />
                </details>
              ))}
          </section>
          <section id="implicare">
            <h2>{contact.title}</h2>
            <Items items={contact.items} />
            <p className="note">
              Nu trimite date despre copii sau documente medicale.{" "}
              <a href="/confidentialitate#mesaje">Cum folosim mesajele</a>
            </p>
            {actions}
          </section>
          <section id="surse">
            <details>
              <summary>
                {sources.title}
                <Plus />
              </summary>
              <Items items={sources.items} />
              {brief.photos.map((photo) => (
                <p key={photo.id}>
                  <Text parts={photo.parts} />
                </p>
              ))}
            </details>
          </section>
        </div>
      </div>
      <div className="shell closing">
        <h2>{projects[grow ? "create-and-belong" : "grow-together"].name}</h2>
        <a
          href={
            grow ? "/proiecte/create-and-belong" : "/proiecte/grow-together"
          }
          className="button"
        >
          Vezi și celălalt proiect <ArrowUpRight size={19} />
        </a>
      </div>
    </article>
  );
}
