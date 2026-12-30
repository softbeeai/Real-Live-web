import { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE.url;
  const routes = [
    "",
    "/about",
    "/download",
    "/privacy-policy",
    "/terms-and-conditions",
    "/cookie-policy",
    "/community-guidelines",
    "/child-safety-standards",
    "/account-delete",
    "/data-deletion-policy",
    "/content-moderation-policy",
    "/copyright-policy",
    "/refund-policy",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}/`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
