import { projects } from "./projects";

export const association = "Asociația pentru Respectarea Drepturilor Omului";
export const pro = "/proiecte/centru-pro-bono";
export const stop = "/proiecte/stop-violentei";
export const grow = "/proiecte/grow-together";
export const create = "/proiecte/create-and-belong";
export const legal = [
  ["/confidentialitate", "Confidențialitate și GDPR"],
  ["/cookies", "Politica de cookie-uri"],
  ["/termeni", "Termeni și condiții"],
  ["/donatii", "Donații și sponsorizări"],
];
export const primary = [
  ["/despre", "Cine suntem"],
  [pro, "Centru Pro Bono"],
  ["/proiecte", "Proiecte"],
  ["/#implica-te", "Implică-te"],
  ["/form/contact", "Contact"],
];
export const upcoming = [
  [grow, projects["grow-together"].name, "Centru de zi pentru copii"],
  [create, projects["create-and-belong"].name, "Atelier de artă pentru tineri adulți"],
];
export const established = [
  [
    stop,
    "STOP VIOLENȚEI",
    "Servicii integrate pentru victimele violenței domestice",
  ],
  [pro, "Centru Pro Bono", "Acces la justiție și asistență juridică"],
  [
    "/combatere-violenta-domestica",
    "Combaterea violenței domestice",
    "2019 – 2020",
  ],
  ["/fara-violenta", "Fără violență", "Educație și prevenire în școli"],
  ["/egalitatea-de-sanse", "Egalitatea de șanse", "2018 – 2019"],
  [
    "/ucraina",
    "Sprijin pentru Ucraina",
    "Voluntariat și informații pentru refugiați",
  ],
];
