import { createFileRoute } from "@tanstack/react-router";
import { CvSite } from "@/components/cv-site";
import { pageSeo } from "@/data/cv";

export const Route = createFileRoute("/pendidikan")({
  head: () => ({
    meta: [
      { title: pageSeo.pendidikan.title },
      { name: "description", content: pageSeo.pendidikan.description },
      { property: "og:title", content: pageSeo.pendidikan.title },
      { property: "og:description", content: pageSeo.pendidikan.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PendidikanPage,
});

function PendidikanPage() {
  return <CvSite page="pendidikan" />;
}