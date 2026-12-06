import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CONCEPT_PROJECTS } from "@/data/studio";
import { DemoShell } from "@/components/demos/DemoShell";
import { MaisonSolenneDemo } from "@/components/demos/MaisonSolenneDemo";
import { ElenaJulianDemo } from "@/components/demos/ElenaJulianDemo";
import { NadiaKhouryDemo } from "@/components/demos/NadiaKhouryDemo";
import { NocturneSalonDemo } from "@/components/demos/NocturneSalonDemo";
import { ChapterThirtyDemo } from "@/components/demos/ChapterThirtyDemo";

export function generateStaticParams() {
  return CONCEPT_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = CONCEPT_PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Demo Not Found" };
  }
  return {
    title: `${project.title} (${project.label})`,
    description: project.description,
  };
}

export default async function DemoDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = CONCEPT_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const renderDemo = () => {
    switch (project.slug) {
      case "maison-solenne-atelier":
        return <MaisonSolenneDemo />;
      case "elena-and-julian-tuscany":
        return <ElenaJulianDemo />;
      case "nadia-khoury-portfolio":
        return <NadiaKhouryDemo />;
      case "nocturne-design-salon":
        return <NocturneSalonDemo />;
      case "thirty-years-of-maya":
        return <ChapterThirtyDemo />;
      default:
        return <MaisonSolenneDemo />;
    }
  };

  return <DemoShell project={project}>{renderDemo()}</DemoShell>;
}
