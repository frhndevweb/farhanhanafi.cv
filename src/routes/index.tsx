import { createFileRoute } from "@tanstack/react-router";
import { CvSite } from "@/components/cv-site";
import { pageSeo } from "@/data/cv";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: pageSeo.home.title },
      { name: "description", content: pageSeo.home.description },
      { property: "og:title", content: pageSeo.home.title },
      { property: "og:description", content: pageSeo.home.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <CvSite page="home" />;
}
