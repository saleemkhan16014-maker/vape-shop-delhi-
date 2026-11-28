import { CATALOG_ITEMS } from "@/data/catalog";
import { BLOG_POSTS } from "@/data/blogs";

const BASE_URL = "https://www.vapeshopsindelhi.com";

export default function sitemap() {
  const lastModified = new Date("2026-11-28");

  const staticRoutes = [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/delhi-delivery`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const catalogRoutes = CATALOG_ITEMS.map((item) => ({
    url: `${BASE_URL}/vapes/${item.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...catalogRoutes, ...blogRoutes];
}
