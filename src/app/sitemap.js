import { CATALOG_ITEMS } from "@/data/catalog";
import { BLOG_POSTS } from "@/data/blogs";
import { DELHI_LOCATIONS } from "@/data/locations";
import { COLLECTIONS } from "@/data/collections";
import { BRANDS } from "@/data/brands";

const BASE_URL = "https://www.vapeshopsindelhi.com";

export default function sitemap() {
  const lastModified = new Date();

  const staticRoutes = [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/vapes`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/delhi-delivery`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/brands`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/vape-price-list-delhi`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/qr-verification-guide`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  const locationRoutes = DELHI_LOCATIONS.map((loc) => ({
    url: `${BASE_URL}/delhi-delivery/${loc.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const collectionRoutes = COLLECTIONS.map((col) => ({
    url: `${BASE_URL}/collections/${col.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const brandRoutes = BRANDS.map((brand) => ({
    url: `${BASE_URL}/brands/${brand.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const catalogRoutes = CATALOG_ITEMS.map((item) => ({
    url: `${BASE_URL}/vapes/${item.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...locationRoutes,
    ...collectionRoutes,
    ...brandRoutes,
    ...catalogRoutes,
    ...blogRoutes,
  ];
}
