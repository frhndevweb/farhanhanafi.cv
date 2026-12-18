import { createFileRoute } from "@tanstack/react-router";
import { CvSite } from "@/components/cv-site";
import { pageSeo } from "@/data/cv";

export const Route = createFileRoute("/sertifikat")({
  head: () => ({
    meta: [
      { title: pageSeo.sertifikat.title },
      { name: "description", content: pageSeo.sertifikat.description },
      { property: "og:title", content: pageSeo.sertifikat.title },
      { property: "og:description", content: pageSeo.sertifikat.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SertifikatPage,
});

function SertifikatPage() {
  return <CvSite page="sertifikat" />;
}