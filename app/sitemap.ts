import { MetadataRoute } from "next";
import { PROJECTS, SITE_CONFIG } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
    const siteUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
    const lastModified = new Date();

    return [
        {
            url: siteUrl,
            lastModified,
            changeFrequency: "monthly",
            priority: 1,
        },
        ...PROJECTS.map((project) => ({
            url: `${siteUrl}/projects/${project.slug}`,
            lastModified,
            changeFrequency: "monthly" as const,
            priority: 0.8,
        })),
    ];
}
