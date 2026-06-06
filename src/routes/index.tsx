import { createFileRoute } from "@tanstack/react-router";
import { Hero3D } from "@/components/site/Hero3D";
import { Showcase } from "@/components/site/Showcase";
import { Featured } from "@/components/site/Featured";
import { Stats } from "@/components/site/Stats";
import { Testimonials } from "@/components/site/Testimonials";
import { CtaBlock } from "@/components/site/CtaBlock";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Velocity Posters — Drive Art. Own Speed." },
      { name: "description", content: "Cinematic, museum-grade automotive posters. Limited drops printed in archival pigment." },
      { property: "og:title", content: "Velocity Posters — Drive Art. Own Speed." },
      { property: "og:description", content: "Cinematic, museum-grade automotive posters." },
      { property: "og:url", content: "https://drive-art-hub.lovable.app/" },
    ],
    links: [
      { rel: "canonical", href: "https://drive-art-hub.lovable.app/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Velocity Posters",
          url: "https://drive-art-hub.lovable.app",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://drive-art-hub.lovable.app/shop?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero3D />
      <Showcase />
      <Featured />
      <Stats />
      <Testimonials />
      <CtaBlock />
    </>
  );
}
