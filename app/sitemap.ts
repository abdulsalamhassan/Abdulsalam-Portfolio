import { MetadataRoute } from "next";
import { PROJECTS, SITE_CONFIG } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
    const { siteUrl } = SITE_CONFIG;

    return [{ url: siteUrl }, ...PROJECTS.map((project) => ({ url: `${siteUrl}/projects/${project.slug}` }))];
}
