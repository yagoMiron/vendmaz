import type { MetadataRoute } from "next";
import { company } from "@/data/company";

const sitemap = (): MetadataRoute.Sitemap => [
  { url: company.website.url, changeFrequency: "monthly", priority: 1 },
];

export default sitemap;
