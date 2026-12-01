import type { MetadataRoute } from "next";
import { getHomeArticlePage } from "@/lib/convex-cache";
import { articleUrl } from "@/lib/urls";

const siteUrl = "https://headsalon.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const firstPage = await getHomeArticlePage(1);
  const otherPages =
    firstPage.totalPages > 1
      ? await Promise.all(
          Array.from({ length: firstPage.totalPages - 1 }, (_, index) =>
            getHomeArticlePage(index + 2),
          ),
        )
      : [];

  const articles = [firstPage, ...otherPages].flatMap((page) =>
    page.items.map((article) => {
      const lastModified = Date.parse(article.date);
      return {
        url: `${siteUrl}${articleUrl(article)}`,
        ...(Number.isNaN(lastModified)
          ? {}
          : { lastModified: new Date(lastModified) }),
      };
    }),
  );

  return [{ url: `${siteUrl}/` }, { url: `${siteUrl}/about` }, ...articles];
}
