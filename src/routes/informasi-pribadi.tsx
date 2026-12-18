import { createFileRoute } from "@tanstack/react-router";
import { CvSite } from "@/components/cv-site";
import { pageSeo } from "@/data/cv";

export const Route = createFileRoute("/informasi-pribadi")({
  head: () => ({
    meta: [
      { title: pageSeo.informasi.title },
      { name: "description", content: pageSeo.informasi.description },
      { property: "og:title", content: pageSeo.informasi.title },
      { property: "og:description", content: pageSeo.informasi.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InformasiPribadiPage,
});

function InformasiPribadiPage() {
  return <CvSite page="informasi" />;
}