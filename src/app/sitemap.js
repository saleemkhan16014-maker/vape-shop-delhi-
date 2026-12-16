import { CATALOG_ITEMS } from "@/data/catalog";
import { BLOG_POSTS } from "@/data/blogs";
import { DELHI_LOCATIONS } from "@/data/locations";
import { COLLECTIONS } from "@/data/collections";
import { BRANDS } from "@/data/brands";

const BASE_URL = "https://www.vapeshopsindelhi.com";
const SITE_LAST_MODIFIED = new Date("2026-12-16T18:30:00+05:30");

function parseBlogDate(dateStr) {
  const parsed = new Date(dateStr);
  return Number.isNaN(parsed.getTime()) ? SITE_LAST_MODIFIED : parsed;
}

export default function sitemap() {
  const lastModified = SITE_LAST_MODIFIED;

  const staticRoutes = [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: "daily",
      priority: 1.0,
      images: [
        `${BASE_URL}/banner/vape-shop-delhi-original-vapes-banner.webp`,
        `${BASE_URL}/banner/vape-shop-delhi-same-day-delivery-banner.webp`,
      ],
    },
    {
      url: `${BASE_URL}/vapes`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.95,
      images: CATALOG_ITEMS.slice(0, 12).map((item) => `${BASE_URL}${item.image}`),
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
      url: `${BASE_URL}/best-disposable-vape-in-delhi`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: CATALOG_ITEMS.filter((i) => i.category === "Disposables")
        .slice(0, 8)
        .map((i) => `${BASE_URL}${i.image}`),
    },
    {
      url: `${BASE_URL}/same-day-vape-delivery-delhi`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/disposable-vape-under-2000-delhi`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
      images: CATALOG_ITEMS.filter((i) => i.price <= 2000).map(
        (i) => `${BASE_URL}${i.image}`
      ),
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
    {
      url: `${BASE_URL}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/refund-policy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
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
    images: CATALOG_ITEMS.filter((item) => item.category === col.categoryName).map(
      (item) => `${BASE_URL}${item.image}`
    ),
  }));

  const brandRoutes = BRANDS.map((brand) => ({
    url: `${BASE_URL}/brands/${brand.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85,
    images: CATALOG_ITEMS.filter(
      (item) => item.brand.toLowerCase() === brand.brandName.toLowerCase()
    ).map((item) => `${BASE_URL}${item.image}`),
  }));

  const catalogRoutes = CATALOG_ITEMS.map((item) => ({
    url: `${BASE_URL}/vapes/${item.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85,
    images: [`${BASE_URL}${item.image}`],
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: parseBlogDate(post.date),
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
