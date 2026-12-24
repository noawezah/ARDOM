import { notFound } from "next/navigation";
import { general, ArchivePage, getRecord } from "@/components/archive";
import { policies, Policy } from "@/components/policies";
type Props = { params: Promise<{ path: string[] }> };
export function generateStaticParams() {
  return [...general, ...policies].map((p) => ({
    path: p.path.slice(1).split("/"),
  }));
}
async function find(params: Props["params"]) {
  const url = "/" + (await params).path.join("/");
  return getRecord(url) ?? policies.find((p) => p.path === url) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  return { title: (await find(params)).title };
}
export default async function Page({ params }: Props) {
  const p = await find(params);
  return "blocks" in p ? <ArchivePage page={p} /> : <Policy item={p} />;
}
