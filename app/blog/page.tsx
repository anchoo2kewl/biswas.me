"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Calendar, ArrowUpRight, ExternalLink } from "lucide-react";
import { fetchBlogPosts, type BlogPost } from "@/lib/blog-api";
import config from "@/config";

export default function BlogPage() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadBlogPosts = async () => {
      setLoading(true);
      setError(null);
      try {
        const posts = await fetchBlogPosts(9);
        setBlogPosts(posts);
      } catch (err) {
        console.error('Failed to load blog posts:', err);
        setError('Failed to load blog posts. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadBlogPosts();
  }, []);

  return (
    <main className="min-h-screen bg-white text-[#18211c]">
      <nav className="sticky top-0 z-40 bg-[#1d4a35]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 md:px-6">
          <Link href="/" className="flex items-center gap-3 text-white">
            <div className="flex h-9 w-9 items-center justify-center rounded bg-[#e6b94f] font-bold text-[#18211c]">
              AB
            </div>
            <div>
              <p className="text-lg font-bold">Anshuman Biswas</p>
            </div>
          </Link>

          <div className="hidden items-center gap-3 text-sm lg:gap-7 lg:text-base text-[#dbe6df] md:flex">
            <Link href="/#description" className="transition hover:text-[#e6b94f]">
              Description
            </Link>
            <Link href="/#work" className="transition hover:text-[#e6b94f]">
              Work
            </Link>
            <Link href="/#products" className="transition hover:text-[#e6b94f]">
              Products
            </Link>
            <Link href="/#tools" className="transition hover:text-[#e6b94f]">
              Tools
            </Link>
            <Link href="/#libraries" className="transition hover:text-[#e6b94f]">
              Libraries
            </Link>
            <Link href="/blog" className="transition hover:text-[#e6b94f]">
              Writing
            </Link>
            <Link href="/#contact" className="transition hover:text-[#e6b94f]">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="mx-auto max-w-6xl px-4 py-8 md:px-6">
        <div className="space-y-4 pt-8">
          <h1 className="font-serif text-5xl tracking-tight md:text-6xl">
            Writing & Insights
          </h1>
          <p className="max-w-2xl text-xl text-[#47524b]">
            Essays on enterprise software, cloud systems, AI, security, and the software ideas I keep returning to.
          </p>
          <div className="pt-2">
            <Link
              href={config.BLOG_VIEW_ALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-[#e6b94f] px-5 py-3 text-base font-bold text-[#18211c] transition hover:bg-[#f0cb74]"
            >
              <ExternalLink className="h-4 w-4" />
              Visit Full Blog Site
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="mx-auto max-w-6xl px-4 py-8 md:px-6">
        {loading ? (
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="">
                <div className="aspect-[16/10] animate-pulse bg-slate-200" />
                <div className="space-y-3 p-6">
                  <div className="h-4 w-1/3 animate-pulse rounded bg-slate-100" />
                  <div className="h-6 w-4/5 animate-pulse rounded bg-slate-200" />
                  <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="mb-4 text-red-600">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 rounded bg-[#e6b94f] px-5 py-3 text-base font-bold text-[#18211c] transition hover:bg-[#f0cb74]"
            >
              Try Again
            </button>
          </div>
        ) : blogPosts.length > 0 ? (
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, index) => (
              <article key={index} className="group ">
                <Link
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {post.cover_image_url ? (
                    <img
                      loading={index < 3 ? "eager" : "lazy"}
                      src={post.cover_image_url}
                      alt={post.title}
                      className="aspect-[16/10] w-full rounded object-cover"
                    />
                  ) : (
                    <div className="aspect-[16/10] w-full rounded bg-[#1d4a35]" />
                  )}

                  <div className="space-y-3 pt-4">
                    <div className="flex items-center justify-between gap-4">
                      {post.categories.length > 0 ? (
                        <span className="font-bold text-[#1d5c3f]">
                          {post.categories[0]}
                        </span>
                      ) : (
                        <span />
                      )}
                      <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-slate-700" />
                    </div>

                    <div className="space-y-3">
                      <h3 className="line-clamp-2 font-serif text-2xl leading-tight decoration-[#e6b94f] decoration-[3px] underline-offset-4 group-hover:underline">
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="line-clamp-4 text-base leading-relaxed text-[#47524b]">
                          {post.excerpt}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-base text-[#5d6961]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {post.date}
                      </span>
                      <span>{post.read_time}</span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="mb-4 text-gray-600">No blog posts available at the moment.</p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded bg-[#e6b94f] px-5 py-3 text-base font-bold text-[#18211c] transition hover:bg-[#f0cb74]"
            >
              Back to Home
            </Link>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="mx-auto mt-16 max-w-6xl px-4 py-16 md:px-6">
        <div className="text-center">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} Anshuman Biswas. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
