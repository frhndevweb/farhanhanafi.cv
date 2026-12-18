import { createFileRoute } from "@tanstack/react-router";
import { CvSite } from "@/components/cv-site";
import { pageSeo } from "@/data/cv";

export const Route = createFileRoute("/kemampuan")({
  head: () => ({
    meta: [
      { title: pageSeo.kemampuan.title },
      { name: "description", content: pageSeo.kemampuan.description },
      { property: "og:title", content: pageSeo.kemampuan.title },
      { property: "og:description", content: pageSeo.kemampuan.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: KemampuanPage,
});

function KemampuanPage() {
  return <CvSite page="kemampuan" />;
}