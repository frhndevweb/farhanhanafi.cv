import { createFileRoute } from "@tanstack/react-router";
import { CvSite } from "@/components/cv-site";
import { pageSeo } from "@/data/cv";

export const Route = createFileRoute("/organisasi")({
  head: () => ({
    meta: [
      { title: pageSeo.organisasi.title },
      { name: "description", content: pageSeo.organisasi.description },
      { property: "og:title", content: pageSeo.organisasi.title },
      { property: "og:description", content: pageSeo.organisasi.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OrganisasiPage,
});

function OrganisasiPage() {
  return <CvSite page="organisasi" />;
}