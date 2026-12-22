import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { Table, Underline, Rows, More } from "@/components/craft";
import { Motion } from "@/components/motion";
import { SupportButton } from "@/components/support";
import {
  association,
  upcoming,
  established,
  stop,
  pro,
  grow,
} from "@/lib/directory";
import { contact, featured, projects } from "@/lib/projects";
import Link from "next/link";
import Image from "next/image";
const areas = [
  [
    "Apărarea drepturilor fundamentale",
    "Promovăm respectarea libertăților individuale, accesul la dreptate și combaterea discriminării.",
    pro,
    "Centru Pro Bono",
  ],
  [
    "Combaterea violenței domestice",
    "Susținem inițiative de informare, prevenire și sprijin pentru persoanele afectate de violența în familie.",
    stop,
    "Proiectul STOP VIOLENȚEI",
  ],
  [
    "Sprijin pentru persoane vulnerabile",
    "Promovăm egalitatea de șanse, integrarea socială și solidaritatea.",
    "/egalitatea-de-sanse",
    "Egalitatea de șanse",
  ],
];
export default function Home() {
  return (
    <>
      <Motion />
      <Table>
        <p className="overline">{association}</p>
        <h1>
          Drepturile omului
          <br />
          nu sunt privilegii.
          <br />
          Sunt pentru <Underline>fiecare.</Underline>
        </h1>
        <p className="cover-intro">
          Credem într-o societate în care demnitatea umană este respectată,
          drepturile sunt cunoscute, iar persoanele vulnerabile nu sunt lăsate
          singure.
        </p>
        <div className="actions justify-center">
          <a className="button" href="#ardom-activitate">
            Descoperă activitatea noastră <ArrowDown size={20} />
          </a>
          <a href="#ardom-contact" className="text-link">
            Contactează ARDOM <ArrowUpRight size={19} />
          </a>
        </div>
      </Table>
      <section className="mission paper-edge" id="ardom-activitate">
        <div className="shell split">
          <div className="mission-photo">
            <Image
              src="/art/impreuna.webp"
              fill
              sizes="(max-width:1024px) 100vw, 60vw"
              alt="Mâini care așază figurine din hârtie albastră, unite într-un lanț."
            />
          </div>
          <div className="mission-copy">
            <p className="eyebrow">Cine suntem · Din 2015</p>
            <h2>O voce pentru demnitate, egalitate și dreptate socială.</h2>
            <p>
              ARDOM este o organizație neguvernamentală independentă, fără scop
              lucrativ, dedicată promovării și apărării drepturilor și
              libertăților fundamentale.
            </p>
            <p>
              Prin informare, educație și proiecte sociale, ne implicăm în
              sprijinirea persoanelor aflate în dificultate și în combaterea
              abuzurilor, discriminării și violenței.
            </p>
            <More href="/despre">Despre asociație</More>
          </div>
        </div>
      </section>
      <section className="ink-panel paper-edge">
        <div className="shell split block">
          <div>
            <p className="eyebrow">Direcții de acțiune</p>
            <h2>Unde ne implicăm</h2>
            <p>
              Activitatea noastră urmărește protejarea drepturilor fundamentale
              și sprijinirea persoanelor și comunităților vulnerabile.
            </p>
          </div>
          <div>
            {areas.map(([t, s, url, link], i) => (
              <details key={t} open={i === 0}>
                <summary>
                  {t}
                  <Plus />
                </summary>
                <p>{s}</p>
                <More href={url}>{link}</More>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="shell block" id="proiecte">
        <div className="split projects-home">
          <div>
            <p className="eyebrow">Proiecte și impact</p>
            <h2>Dincolo de principii, acțiuni concrete.</h2>
            <p>
              Prin proiectul „STOP VIOLENȚEI. Servicii integrate pentru
              victimele violenței domestice”, ARDOM a promovat informarea,
              conștientizarea și sprijinul pentru victime.
            </p>
            <More href="/proiecte">Toate proiectele</More>
          </div>
          <div>
            <Rows items={established.slice(0, 2)} />
            <p className="eyebrow upcoming">În pregătire</p>
            <Rows items={upcoming} />
          </div>
        </div>
      </section>
      <aside className="appeal paper-edge">
        <div className="shell appeal-content">
          <Image
            src="/art/iepure.webp"
            loading="eager"
            width={450}
            height={653}
            alt=""
            unoptimized
          />
          <div>
            <p className="eyebrow">Crăciun 2026 · {projects[featured].name}</p>
            <h2>Facem loc pentru joacă.</h2>
            <p>
              Ajută-ne să pregătim un centru de zi unde copiii să se joace, să
              învețe și să lege prietenii.
            </p>
            <div className="actions">
              <SupportButton tone="blue" />
              <More href={grow}>Descoperă proiectul</More>
            </div>
          </div>
        </div>
      </aside>
      <section id="implica-te" className="shell block split involvement">
        <div>
          <p className="eyebrow">Fii parte din schimbare</p>
          <h2>Implicarea fiecăruia contează.</h2>
          <p>
            Poți susține misiunea ARDOM prin timp, experiență, competențe și
            parteneriate.
          </p>
          <Link className="text-link" href="/confidentialitate#mesaje">
            Cum folosim mesajele
          </Link>
        </div>
        <div>
          <h3>Oferă din timpul și experiența ta</h3>
          <p>
            Contribuie la inițiativele noastre cu abilități juridice, sociale,
            educaționale sau de comunicare.
          </p>
          <a
            className="text-link"
            href={"mailto:" + contact + "?subject=Voluntariat%20ARDOM"}
          >
            Scrie-ne pentru voluntariat <ArrowUpRight size={18} />
          </a>
          <h3>Construim proiecte împreună</h3>
          <p>
            Suntem deschiși colaborării cu organizații, instituții și companii
            care împărtășesc misiunea noastră.
          </p>
          <a
            className="text-link"
            href={"mailto:" + contact + "?subject=Parteneriat%20ARDOM"}
          >
            Propune un parteneriat <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
      <div className="shell closing">
        <blockquote>
          „Respectul pentru drepturile omului începe cu respectul pentru fiecare
          persoană.”
        </blockquote>
        <Link href="/form/contact" className="button">
          Contactează ARDOM <ArrowUpRight size={18} />
        </Link>
      </div>
    </>
  );
}
