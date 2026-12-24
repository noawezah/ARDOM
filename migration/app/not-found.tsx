import { More } from "@/components/craft";
export default function Missing() {
  return (
    <div className="shell block">
      <h1>Pagina nu a fost găsită.</h1>
      <More href="/search/node">Caută în site</More>
    </div>
  );
}
