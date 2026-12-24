import Contact from "./contact";
import { contact } from "@/lib/projects";
export const metadata = { title: "Contact" };
export default function Page() {
  return (
    <div className="shell split reading">
      <div>
        <p className="eyebrow">Contact</p>
        <h1>Ai o întrebare sau vrei să te implici?</h1>
        <p>
          Scrie-ne pentru informații despre activitatea asociației, colaborări
          sau posibilități de implicare.
        </p>
        <a className="text-link" href={"mailto:" + contact}>
          {contact}
        </a>
      </div>
      <Contact />
    </div>
  );
}
