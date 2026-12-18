import { createFileRoute } from "@tanstack/react-router";
import { CvSite } from "@/components/cv-site";
import { pageSeo } from "@/data/cv";

export const Route = createFileRoute("/profil")({
  head: () => ({
    meta: [
      { title: pageSeo.profil.title },
      { name: "description", content: pageSeo.profil.description },
      { property: "og:title", content: pageSeo.profil.title },
      { property: "og:description", content: pageSeo.profil.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProfilPage,
});

function ProfilPage() {
  return <CvSite page="profil" />;
}