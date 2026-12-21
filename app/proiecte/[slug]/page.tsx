import { notFound } from "next/navigation";
import { projectList } from "@/lib/projects";
import { Motion } from "@/components/motion";
import { ProjectBody } from "@/components/sections";
import { CompanyBrief } from "@/components/company-brief";
import { ArchivePage, getRecord } from "@/components/archive";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return [
    ...projectList.map((item) => ({ slug: item.id })),
    { slug: "centru-pro-bono" },
    { slug: "stop-violentei" },
  ];
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    p = projectList.find((p) => p.id === slug);
  return {
    title: p?.name ?? getRecord("/proiecte/" + slug)?.title,
    description: p?.summary,
  };
}
export default async function Project({ params }: Props) {
  const { slug } = await params,
    p = projectList.find((p) => p.id === slug);
  if (!p) {
    const old = getRecord("/proiecte/" + slug);
    if (!old) notFound();
    return <ArchivePage page={old} />;
  }
  return (
    <>
      <Motion />
      <ProjectBody project={p}>
        {p.id === "grow-together" && <CompanyBrief />}
      </ProjectBody>
    </>
  );
}
