import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

// Public, indexable pages only.
const paths = ["", "/terms", "/privacy"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();

    return paths.map((path) => ({
        url: `${siteUrl}${path}`,
        lastModified,
    }));
}
