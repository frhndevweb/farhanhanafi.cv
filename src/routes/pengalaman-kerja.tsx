import { createFileRoute } from "@tanstack/react-router";
import { CvSite } from "@/components/cv-site";
import { pageSeo } from "@/data/cv";

export const Route = createFileRoute("/pengalaman-kerja")({
  head: () => ({
    meta: [
      { title: pageSeo.pengalaman.title },
      { name: "description", content: pageSeo.pengalaman.description },
      { property: "og:title", content: pageSeo.pengalaman.title },
      { property: "og:description", content: pageSeo.pengalaman.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PengalamanKerjaPage,
});

function PengalamanKerjaPage() {
  return <CvSite page="pengalaman" />;
}