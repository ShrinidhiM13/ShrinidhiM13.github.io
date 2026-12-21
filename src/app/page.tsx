import { Column, Meta, Schema } from "@once-ui-system/core";
import { notFound } from "next/navigation";
import { isRouteEnabled } from "@/utils/routes";
import { home, about, person, baseURL } from "@/resources";
import { canonicalAlternates } from "@/utils/seo";
import { HeroSplit } from "@/components/sections/HeroSplit";
import { TimelineSection } from "@/components/sections/TimelineSection";

export async function generateMetadata() {
  const metadata = Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    alternates: canonicalAlternates(home.path),
    image: home.image,
  });
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default function Home() {
  if (!isRouteEnabled("/")) notFound();

  return (
    <Column maxWidth="m" gap="48" paddingY="12" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image="/images/og/home.jpg"
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <HeroSplit />
      <TimelineSection />
    </Column>
  );
}
