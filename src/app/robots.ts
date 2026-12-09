import type { MetadataRoute } from "next";
import { company } from "@/data/company";

const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: "*", allow: "/", disallow: "/api/" },
  sitemap: `${company.website.url}/sitemap.xml`,
});

export default robots;
