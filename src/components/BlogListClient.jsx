"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { FiSearch, FiArrowRight } from "react-icons/fi";
import { BLOG_CATEGORIES } from "@/data/blogs";

export default function BlogListClient({ posts }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [posts, selectedCategory, query]);

  return (
    <div className="space-y-8">
      {/* Filter Pills + Search Input */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter blog guides by category"
          className="flex flex-wrap items-center gap-2"
        >
          {BLOG_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#c20117] text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-[#001c5c] hover:text-[#001c5c]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <FiSearch
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides..."
            aria-label="Search Delhi vaping guides"
            className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#001c5c] focus:outline-none"
          />
        </div>
      </div>

      {/* Blog Articles List */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-8 text-center space-y-2">
          <p className="text-base font-bold text-[#001c5c]">
            No guides matched your search
          </p>
          <p className="text-sm text-slate-600">
            Try clearing your search or selecting &ldquo;All&rdquo; categories.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-2xs transition-all duration-200 hover:border-[#001c5c]/30 hover:shadow-md"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <time dateTime={post.date}>{post.date}</time>
                  <span aria-hidden="true">&bull;</span>
                  <span>{post.readTime}</span>
                  <span aria-hidden="true">&bull;</span>
                  <span className="font-bold text-[#001c5c]">
                    {post.category}
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold tracking-tight text-[#001c5c] group-hover:text-[#c20117] transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
                  {post.excerpt}
                </p>

                <div className="pt-1">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#c20117] hover:text-[#001c5c] transition-colors"
                  >
                    <span>Read guide</span>
                    <FiArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
