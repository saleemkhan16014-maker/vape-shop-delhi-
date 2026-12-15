import Link from "next/link";
import { BLOG_POSTS } from "@/data/blogs";
import BlogListClient from "@/components/BlogListClient";

export const metadata = {
  alternates: {
    canonical: "/blog",
  },
  title: "Vape Blog — Delhi Buying Guides, Reviews & Delivery Tips",
  description:
    `Explore ${BLOG_POSTS.length} expert vaping guides from Vape Shop Delhi: best disposable vapes in Delhi, QR authenticity checks, pod kit comparisons, nic salts, and same-day Delhi NCR delivery.`,
  keywords: [
    "vape blog delhi",
    "best disposable vape in delhi",
    "how to verify elfbar delhi",
    "vape delivery delhi ncr guide",
    "nicotine salts delhi",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopsindelhi.com/blog",
    siteName: "Vape Shop Delhi",
    title: "Vape Blog — Delhi Buying Guides, Reviews & Delivery Tips | Vape Shop Delhi",
    description:
      `${BLOG_POSTS.length} expert guides from Vape Shop Delhi on best disposable vapes, QR verification, pod systems & 45-min Delhi NCR delivery.`,
    images: [{ url: "/banner/banner1.png", width: 1200, height: 630, alt: "Vape Shop Delhi Blog" }],
  },
};

export default function BlogPage() {
  return (
    <div className="bg-white">
      <section
        aria-labelledby="blog-heading"
        className="section-spacing bg-white"
      >
        <div className="site-container space-y-8">
          {/* Breadcrumb & Header */}
          <div className="space-y-4">
            <nav
              aria-label="Breadcrumb"
              className="text-xs sm:text-sm text-slate-500"
            >
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-[#001c5c] transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="font-semibold text-[#c20117]" aria-current="page">
                  Blog
                </li>
              </ol>
            </nav>

            <div className="space-y-2.5">
              <h1
                id="blog-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#001c5c]"
              >
                Vape <span className="text-[#c20117]">Blog</span>
              </h1>
              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600">
                Buying guides, brand comparisons, device reviews, and Delhi NCR
                delivery advice from{" "}
                <strong className="font-semibold text-[#001c5c]">
                  Vape Shop Delhi
                </strong>
                .
              </p>
            </div>
          </div>

          {/* Interactive Filter & 18 Blog Cards */}
          <BlogListClient posts={BLOG_POSTS} />
        </div>
      </section>
    </div>
  );
}
