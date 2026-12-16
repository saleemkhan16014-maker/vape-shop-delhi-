import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowRight, FiZap } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { BLOG_POSTS } from "@/data/blogs";
import { DELHI_LOCATIONS } from "@/data/locations";
import { BRANDS } from "@/data/brands";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);
  if (!post) {
    return { title: "Guide Not Found" };
  }
  const suffix = " | Vape Shop Delhi";
  const maxBase = 58 - suffix.length;
  const rawBase = post.seoTitle || post.title;
  const cleanBase =
    rawBase.length <= maxBase
      ? rawBase
      : rawBase.slice(0, maxBase).replace(/[\s:,\-–—]+$/, "");
  const fullTitle = `${cleanBase}${suffix}`;
  const cleanDesc =
    post.excerpt.length <= 155
      ? post.excerpt
      : post.excerpt.slice(0, 152).replace(/[\s,]+$/, "") + ".";

  return {
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    title: {
      absolute: fullTitle,
    },
    description: cleanDesc,
    keywords: [post.category, "vape shop delhi", "vape guide delhi", "delhi ncr vape"],
    openGraph: {
      type: "article",
      locale: "en_IN",
      url: `https://www.vapeshopsindelhi.com/blog/${post.slug}`,
      siteName: "Vape Shop Delhi",
      title: fullTitle,
      description: cleanDesc,
      images: [
        {
          url: "/banner/vape-shop-delhi-original-vapes-banner.webp",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: cleanDesc,
      images: ["/banner/vape-shop-delhi-original-vapes-banner.webp"],
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(
    0,
    3
  );

  const parsedDate = new Date(post.date);
  const isoDate = Number.isNaN(parsedDate.getTime())
    ? "2026-04-01"
    : parsedDate.toISOString().split("T")[0];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: isoDate,
    dateModified: isoDate,
    image: "https://www.vapeshopsindelhi.com/banner/vape-shop-delhi-original-vapes-banner.webp",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.vapeshopsindelhi.com/blog/${post.slug}`,
    },
    author: {
      "@type": "Organization",
      name: post.author || "Vape Shop Delhi",
    },
    publisher: {
      "@type": "Organization",
      name: "Vape Shop Delhi",
      logo: {
        "@type": "ImageObject",
        url: "https://www.vapeshopsindelhi.com/logo.png",
      },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Vape Shop Delhi",
        item: "https://www.vapeshopsindelhi.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://www.vapeshopsindelhi.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `https://www.vapeshopsindelhi.com/blog/${post.slug}`,
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <article className="section-spacing bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-4xl space-y-8">
            {/* Breadcrumb & Back Link */}
            <div className="space-y-4">
              <nav
                aria-label="Breadcrumb"
                className="text-xs sm:text-sm text-slate-500"
              >
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <Link
                      href="/"
                      className="hover:text-[#001c5c] transition-colors"
                    >
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link
                      href="/blog"
                      className="hover:text-[#001c5c] transition-colors"
                    >
                      Blog
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li
                    className="font-semibold text-[#c20117] truncate max-w-[240px] sm:max-w-md"
                    aria-current="page"
                  >
                    {post.title}
                  </li>
                </ol>
              </nav>

              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#001c5c] hover:text-[#c20117] transition-colors"
              >
                <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to All Guides</span>
              </Link>
            </div>

            {/* Article Header */}
            <header className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-slate-500">
                <span className="rounded-full bg-[#c20117]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#c20117]">
                  {post.category}
                </span>
                <span aria-hidden="true">&bull;</span>
                <time dateTime={post.date}>{post.date}</time>
                <span aria-hidden="true">&bull;</span>
                <span>{post.readTime}</span>
                <span aria-hidden="true">&bull;</span>
                <span>By {post.author}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#001c5c] leading-tight">
                {post.title}
              </h1>

              {/* Highlighted Intro Callout */}
              <div className="rounded-xl border border-[#c20117]/25 border-l-4 border-l-[#c20117] bg-slate-50/80 p-4 sm:p-5 text-sm sm:text-base leading-relaxed text-slate-700">
                {post.introQuote}
              </div>
            </header>

            {/* Article Body Sections */}
            <div className="space-y-6">
              {post.sections.map((section) => (
                <section key={section.heading} className="space-y-2">
                  <h2 className="text-lg sm:text-xl font-bold text-[#001c5c]">
                    {section.heading}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>

            {/* Summary & Delhi Dispatch Advice Box */}
            <aside
              aria-label="Delhi NCR dispatch advice"
              className="rounded-2xl border border-[#001c5c]/15 bg-slate-50/70 p-5 sm:p-7 space-y-4"
            >
              <div className="space-y-1.5">
                <h2 className="text-base sm:text-lg font-extrabold text-[#c20117]">
                  Summary &amp; Delhi Dispatch Advice
                </h2>
                <p className="text-sm sm:text-base text-slate-700">
                  {post.summaryAdvice}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200 pt-4">
                <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#001c5c]">
                  <FiZap className="h-4 w-4 text-[#c20117]" aria-hidden="true" />
                  <span>Fast 45&ndash;120 Min Delivery across Delhi NCR</span>
                </p>
                <a
                  href={`https://wa.me/917404563603?text=${encodeURIComponent(
                    `Hi Vape Shop Delhi, I read "${post.title}" and want to order.`
                  )}`}
                  data-whatsapp-link=""
                  data-whatsapp-text={`Hi Vape Shop Delhi, I read "${post.title}" and want to order.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c20117] px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#001c5c] transition-colors"
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            </aside>

            {/* Quick Shop & Delhi Hubs Cross-Links */}
            <section
              aria-label="Shop Devices and Delhi NCR Delivery Hubs"
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 space-y-4"
            >
              <h2 className="text-base sm:text-lg font-extrabold text-[#001c5c]">
                Explore Original Vapes &amp; Same-Day Delhi Hubs
              </h2>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/vapes"
                  className="rounded-full bg-[#001c5c] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#c20117] transition-colors"
                >
                  All 40 Vapes
                </Link>
                <Link
                  href="/vape-price-list-delhi"
                  className="rounded-full bg-[#c20117] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#001c5c] transition-colors"
                >
                  2026 Delhi Price List
                </Link>
                {BRANDS.slice(0, 6).map((b) => (
                  <Link
                    key={b.slug}
                    href={`/brands/${b.slug}`}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#001c5c] hover:border-[#001c5c]"
                  >
                    {b.brandName} Delhi
                  </Link>
                ))}
                {DELHI_LOCATIONS.slice(0, 6).map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/delhi-delivery/${loc.slug}`}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#c20117] hover:text-[#c20117]"
                  >
                    Vape Shop {loc.shortName}
                  </Link>
                ))}
              </div>
            </section>

            {/* Related Guides */}
            <section
              aria-labelledby="related-guides-heading"
              className="border-t border-slate-200 pt-8 space-y-5"
            >
              <h2
                id="related-guides-heading"
                className="text-xl sm:text-2xl font-extrabold text-[#001c5c]"
              >
                More Helpful{" "}
                <span className="text-[#c20117]">Delhi Vaping Guides</span>
              </h2>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {relatedPosts.map((rel) => (
                  <article
                    key={rel.slug}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs hover:border-[#001c5c]/30 hover:shadow-sm transition-all"
                  >
                    <div className="space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#001c5c]">
                        {rel.category}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-[#001c5c] leading-snug">
                        <Link
                          href={`/blog/${rel.slug}`}
                          className="hover:text-[#c20117] transition-colors"
                        >
                          {rel.title}
                        </Link>
                      </h3>
                    </div>
                    <Link
                      href={`/blog/${rel.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#c20117] hover:text-[#001c5c] transition-colors"
                    >
                      <span>Read article</span>
                      <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
