import Link from "next/link";
import { association, legal } from "@/lib/directory";
import { contact, projects } from "@/lib/projects";
import { SupportButton } from "./support";
const email = <a href={"mailto:" + contact}>{contact}</a>;
const privacy = (
  <Link href="/confidentialitate">Informarea privind protecția datelor</Link>
);
const content = [
  <>
    <p className="lead">
      {association} (ARDOM), CIF 34422468, București, România, este operatorul
      datelor pentru acest site. Pentru întrebări privind datele tale, scrie la{" "}
      {email}.
    </p>
    <h2>Ce date folosim și de ce</h2>
    <p>
      Când vizitezi site-ul, serverul primește adresa IP, ora cererii, pagina
      solicitată și informații tehnice despre browser. Scopul este afișarea
      paginilor, diagnosticarea erorilor și protejarea serviciului. Temeiul
      propus este interesul legitim de a menține site-ul funcțional și sigur
      (art. 6 alin. 1 lit. f RGPD).
    </p>
    <p>
      Când alegi să ne scrii, primești un mesaj editabil în aplicația ta de
      e-mail. ARDOM primește adresa, numele și informațiile incluse în mesaj
      numai dacă îl trimiți. Folosim aceste date pentru a răspunde solicitării
      tale și pentru a discuta despre proiecte, voluntariat sau parteneriate, în
      baza interesului legitim de a răspunde corespondenței.
    </p>
    <p>
      Dacă ne ceri să pregătim un contract la care vei fi parte, folosim datele
      necesare demersurilor precontractuale (art. 6 alin. 1 lit. b). Când legea
      impune păstrarea unor documente, temeiul este obligația legală (lit. c).
      Furnizarea datelor prin e-mail este voluntară. Avem nevoie de o adresă de
      răspuns ca să te putem contacta.
    </p>
    <p>
      Nu trimite dosare medicale, acte de identitate sau date despre copii prin
      mesajul inițial. Site-ul nu procesează plăți și nu folosește profilare ori
      decizii automate.
    </p>
    <h2>Acces și păstrare</h2>
    <p>
      Mesajele sunt destinate echipei care gestionează solicitarea. Furnizorii
      de găzduire și e-mail pot prelucra date tehnice sau corespondența în
      măsura necesară serviciului. Autoritățile pot primi informații în cazurile
      prevăzute de lege.
    </p>
    <p>
      Criteriile de păstrare sunt timpul necesar răspunsului și urmăririi
      solicitării, soluționarea eventualelor litigii și termenele impuse de
      lege. Pentru jurnalele tehnice contează perioada necesară depistării și
      investigării incidentelor.
    </p>
    <p>
      Chestionarele și resursele externe se deschid la alegerea ta. Consultă
      informările serviciilor respective înainte de a introduce date.{" "}
      <Link href="/cookies">Cum funcționează cookie-urile</Link>.
    </p>
    <h2 id="drepturi">Drepturile tale</h2>
    <p>
      Poți solicita acces la date, rectificare, ștergere, restricționarea
      prelucrării și, când sunt îndeplinite condițiile legale, portabilitate. Te
      poți opune prelucrării bazate pe interes legitim. Când prelucrarea se
      bazează pe consimțământ, îl poți retrage pentru viitor.
    </p>
    <p>
      Trimite cererea la {email}. Ai dreptul de a depune o plângere la{" "}
      <a href="https://www.dataprotection.ro/index.jsp?lang=ro&page=Transmiterea_plangerilor_catre_ANSPDCP">
        Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter
        Personal
      </a>{" "}
      și de a te adresa instanței. Consultă{" "}
      <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=ro">
        Regulamentul (UE) 2016/679
      </a>
      .
    </p>
    <p className="notice">
      Versiune de lucru pentru previzualizare. Înainte de publicare, ARDOM va
      verifica temeiurile prelucrării, datele operatorului, furnizorii,
      perioadele efective de păstrare și eventualele transferuri în afara
      Spațiului Economic European și garanțiile aplicabile.
    </p>
  </>,
  <>
    <p className="lead">
      Această versiune a site-ului nu setează cookie-uri de publicitate, analiză
      sau personalizare. Nu include pixeli de urmărire.
    </p>
    <h2>Ce rămâne în browser</h2>
    <p>
      Un cookie este un mic fișier pe care un site îl poate salva în browser.
      Meniul, căutarea și opțiunile din dialogul de sprijin funcționează fără a
      salva alegerile tale în cookie-uri. Imaginile și fonturile sunt servite
      local și pot fi păstrate în memoria cache a browserului.
    </p>
    <h2>Site-uri externe</h2>
    <p>
      Chestionarele Microsoft Forms, sursele documentare și alte pagini externe
      au reguli proprii. Site-ul nu încarcă formularele Microsoft în fundal.
      Serviciul extern este accesat când urmezi linkul.
    </p>
    <h2>Opțiunile tale</h2>
    <p>
      Din setările browserului poți vedea, bloca și șterge datele stocate de
      site-uri. Pentru întrebări, scrie la {email}. {privacy}.
    </p>
  </>,
  <>
    <p className="lead">
      Site-ul este administrat de {association}, CIF 34422468. Contact pentru
      întrebări și corecturi prin {email}.
    </p>
    <h2>Utilizarea informațiilor</h2>
    <p>
      Prezentăm misiunea, proiectele și activitățile asociației. Materialele din
      arhivă reflectă perioadele în care au fost redactate. Pentru o situație
      juridică concretă, solicită sfatul unui specialist. Verifică
      disponibilitatea serviciilor direct cu echipa.
    </p>
    <h2>Proiecte în pregătire</h2>
    <p>
      „{projects["grow-together"].name}” și „
      {projects["create-and-belong"].name}” sunt în dezvoltare. Nu sunt deschise
      înscrierile. Un mesaj de interes nu creează un contract sau o obligație de
      plată. <Link href="/donatii">Cum poți susține proiectele</Link>.
    </p>
    <h2 id="imagini">Imagini și materiale</h2>
    <p>
      Imaginile au rol ilustrativ. Obiectele din lut, hârtia pliată și scena cu
      figurine decupate sunt ilustrații generate cu ajutorul inteligenței
      artificiale. Fotografiile din paginile proiectelor sunt din Pexels.
      Autorii și linkurile sunt disponibile în secțiunea „Surse și imagini” de
      la finalul fiecărui proiect.
    </p>
    <p>
      Pentru reutilizarea materialelor, verifică licențele titularilor și
      scrie-ne dacă ai nevoie de acordul ARDOM. Conținutul site-urilor externe
      aparține autorilor respectivi. {privacy}.
    </p>
  </>,
  <>
    <p className="lead">
      Poți cere detaliile pentru o donație individuală, o sponsorizare din
      partea companiei sau sprijin în materiale și servicii.
    </p>
    <h2>Cum procedezi</h2>
    <p>
      Alege proiectul și tipul de sprijin. Butonul de e-mail pregătește un mesaj
      pe care îl poți modifica. Îl trimiți din aplicația ta. Echipa ARDOM îți
      poate confirma nevoile actuale, documentele și pașii următori.
    </p>
    <div className="actions">
      <SupportButton tone="blue" />
      <SupportButton tone="outline" kind="person" />
    </div>
    <h2>Înainte să contribui</h2>
    <p>
      Site-ul nu încasează bani și nu colectează date bancare. Pentru
      confirmarea beneficiarului, destinației sprijinului, modalității de plată
      sau pentru clarificări privind o contribuție anterioară, scrie la {email}.
      Nu trimite datele cardului prin e-mail.
    </p>
    <p>{privacy}.</p>
  </>,
];
export const policies = legal.map(([path, title], i) => ({
  path,
  title,
  body: content[i],
}));
export function Policy({ item }: { item: (typeof policies)[number] }) {
  return (
    <article className="shell split reading">
      <aside>
        <p className="eyebrow">Informații legale · ARDOM</p>
        <h1>{item.title}</h1>
        <nav aria-label="Alte informații legale">
          {legal
            .filter(([url]) => url !== item.path)
            .map(([url, t]) => (
              <Link key={url} href={url}>
                {t}
              </Link>
            ))}
        </nav>
      </aside>
      <div className="prose">{item.body}</div>
    </article>
  );
}
