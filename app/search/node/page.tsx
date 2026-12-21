import growText from "@/lib/grow-together.json";
import createText from "@/lib/create-and-belong.json";
import records from "@/lib/archive.json";
import { upcoming, legal, primary } from "@/lib/directory";
import Search from "./search";
export const metadata = { title: "Caută în site" };
export default function Page() {
  const pages = [
    ...records.map((r) => [
      r.path,
      r.title,
      r.blocks.map((b) => b.text).join(" "),
    ]),
    ...upcoming.map((fields, i) => [
      ...fields,
      [growText, createText][i].sections
        .map(
          (s) =>
            s.title +
            " " +
            s.items
              .map(
                (item) =>
                  item.label + " " + item.parts.map((p) => p.text).join(" "),
              )
              .join(" "),
        )
        .join(" "),
    ]),
    ...legal,
    ...primary.slice(3),
    ["/", "Acasă", "Asociația pentru Respectarea Drepturilor Omului"],
    ["/#implica-te", "Voluntariat și parteneriate", "sponsorizare"],
  ];
  return (
    <div className="shell split reading">
      <div>
        <p className="eyebrow">ARDOM</p>
        <h1>Caută în site</h1>
      </div>
      <Search pages={pages} />
    </div>
  );
}
