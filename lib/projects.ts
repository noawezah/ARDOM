export const contact = "contact@ardom.ro";
export const companyBriefUrl = "/output/pdf/ARDOM-Grow-Together.pdf";

export const photos = {
  roata: {
    id: "18776176",
    alt: "Mâinile unui adult și ale unui copil dau formă lutului pe roata olarului.",
  },
  plastilina: {
    id: "8422160",
    alt: "Un copil modelează un iepure roz și portocaliu din plastilină.",
  },
  atelier: {
    id: "4241344",
    alt: "Copii și adulți pictează la aceeași masă de lucru.",
  },
  pictura: {
    id: "32323455",
    alt: "Un artist conturează forme cu o pensulă lată.",
  },
  lut: {
    id: "40794528",
    alt: "Mâini care modelează o placă de lut cu motive în relief.",
  },
  ceramica: {
    id: "37042751",
    alt: "Detalii pictate de mână pe un obiect din ceramică.",
  },
};
export type PhotoName = keyof typeof photos;
export type ProjectId = "grow-together" | "create-and-belong";
export const featured: ProjectId = "grow-together";

export type Project = {
  id: ProjectId;
  name: string;
  title: string;
  category: string;
  summary: string;
  pilot: string;
  status: string;
  images: [PhotoName, PhotoName, PhotoName];
  support: [string, string, string];
};
export const projects: Record<ProjectId, Project> = {
  "grow-together": {
    id: "grow-together",
    name: "Grow Together",
    title: "Creștem împreună",
    category: "Centru de zi pentru copii",
    summary:
      "Un centru de zi unde copiii să învețe prin joc, să lege prietenii și să primească sprijin în ritmul lor.",
    pilot:
      "Ne propunem să începem cu aproximativ 20 de copii. Vor putea alege între jocuri, ateliere și momente de odihnă, în ritmul lor.",
    status:
      "Centrul este în dezvoltare. Nu este încă deschis și nu facem înscrieri. Urmează consultarea familiilor, găsirea spațiului, pregătirea echipei și obținerea finanțării și a aprobărilor necesare.",
    images: ["roata", "plastilina", "atelier"],
    support: [
      "Amenajarea spațiului accesibil",
      "Materiale pentru joc și învățare",
      "Formarea echipei",
    ],
  },
  "create-and-belong": {
    id: "create-and-belong",
    name: "Create & Belong",
    title: "Creează și aparține",
    category: "Atelier de artă pentru adulți",
    summary:
      "Un atelier accesibil în care tinerii adulți să lucreze alături de artiști, de la primele schițe la expoziții.",
    pilot:
      "Ne dorim să aducem împreună aproximativ 20 de tineri adulți și artiști profesioniști. Fiecare va putea alege ce vrea să creeze.",
    status:
      "Atelierul este în dezvoltare. Urmează consultarea tinerilor și a familiilor, alegerea unui spațiu, recrutarea artiștilor și a echipei de sprijin, asigurarea finanțării și obținerea aprobărilor necesare.",
    images: ["pictura", "lut", "ceramica"],
    support: [
      "Mobilier și echipamente accesibile",
      "Materiale pentru ateliere",
      "Mentorat artistic și expoziții",
    ],
  },
};
export const projectList = Object.values(projects);
