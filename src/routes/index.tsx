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
