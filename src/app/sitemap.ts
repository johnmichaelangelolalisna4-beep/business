import { MetadataRoute } from "next";
import { MarketplaceService } from "@/lib/data/marketplace-service";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://baboyhub.ph";
  const listings = await MarketplaceService.getListings();

  const regions = [
    "batangas",
    "bulacan",
    "cebu",
    "davao",
    "pampanga",
    "bukidnon",
    "iloilo",
    "bicol",
  ];

  const listingUrls: MetadataRoute.Sitemap = listings.map((l) => ({
    url: `${siteUrl}/listings/${l.slug}`,
    lastModified: new Date(l.updated_at || l.created_at),
    changeFrequency: "daily",
    priority: 0.8,
  }));

  const regionUrls: MetadataRoute.Sitemap = regions.map((r) => ({
    url: `${siteUrl}/pigs-for-sale/${r}`,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 0.9,
  }));

  const staticUrls: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}`,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/dashboard/listings/new`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/offline`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];

  return [...staticUrls, ...regionUrls, ...listingUrls];
}
