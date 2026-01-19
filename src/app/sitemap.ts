import { MetadataRoute } from "next";
import { siteData } from "@/data/siteData";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://radhayglobal.com";

export default function sitemap(): MetadataRoute.Sitemap {
    const staticRoutes = [
        "",
        "/about",
        "/services",
        "/portfolio",
        "/contact",
        "/privacy-policy",
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: route === "" ? 1 : 0.8,
    }));

    const serviceRoutes = siteData.services.map((service) => ({
        url: `${baseUrl}/services/${service.id}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.9,
    }));

    return [...staticRoutes, ...serviceRoutes];
}
