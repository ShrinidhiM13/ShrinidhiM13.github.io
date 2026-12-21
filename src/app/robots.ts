import { baseURL, seo } from "@/resources";
import { galleryIsPublic } from "@/utils/gallerySeo";
import { aiSearchBots, aiTrainingBots } from "@/resources/aiCrawlers";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const allow = ["/"];

type Rule = Extract<MetadataRoute.Robots["rules"], unknown[]>[number];

export default function robots(): MetadataRoute.Robots {
  const { search, training, searchBots, trainingBots } = seo.aiCrawlers;

  const aiGroup = (userAgent: string[], allowed: boolean): Rule[] => {
    if (userAgent.length === 0) return [];
    return [allowed ? { userAgent, allow } : { userAgent, disallow: "/" }];
  };

  return {
    rules: [
      { userAgent: "*", allow },
      ...aiGroup(searchBots ?? aiSearchBots, search),
      ...aiGroup(trainingBots ?? aiTrainingBots, training),
    ],
    sitemap: [
      `${baseURL}/sitemap.xml`,
      ...(seo.imageSitemap && galleryIsPublic() ? [`${baseURL}/sitemap-images.xml`] : []),
    ],
  };
}
