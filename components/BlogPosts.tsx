'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Calendar, Clock, Search, X } from 'lucide-react';
import {
  BLOG_CATEGORIES,
  BlogCategory,
  BlogPost,
  blogPosts,
} from '@/lib/blogPosts';

const INITIAL_VISIBLE_COUNT = 5;
const LOAD_MORE_STEP = 4;

interface BlogPostsProps {
  posts?: BlogPost[];
}

const BlogPosts = ({ posts }: BlogPostsProps) => {
  const activePosts = useMemo(
    () => (posts && posts.length > 0 ? posts : blogPosts),
    [posts]
  );

  const [activeCategory, setActiveCategory] = useState<'All' | BlogCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [railTab, setRailTab] = useState<'latest' | 'popular'>('latest');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const featuredPost = useMemo(
    () => activePosts.find((p) => p.featured) ?? activePosts[0],
    [activePosts]
  );

  const latestPosts = useMemo(
    () => activePosts.filter((p) => p.slug !== featuredPost.slug).slice(0, 4),
    [activePosts, featuredPost.slug]
  );

  const popularPosts = useMemo(
    () =>
      [...activePosts]
        .filter((p) => typeof p.popularRank === 'number')
        .sort((a, b) => (a.popularRank ?? 99) - (b.popularRank ?? 99))
        .slice(0, 4),
    [activePosts]
  );

  const isFiltering = activeCategory !== 'All' || searchQuery.trim().length > 0;

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return activePosts.filter((post) => {
      if (!isFiltering && post.slug === featuredPost.slug) {
        return false;
      }
      const matchesCategory =
        activeCategory === 'All' || post.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        post.title.toLowerCase().includes(query) ||
        post.summary.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query)
      );
    });
  }, [activeCategory, activePosts, featuredPost.slug, isFiltering, searchQuery]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredPosts.length - visiblePosts.length);

  const handleCategoryChange = (category: 'All' | BlogCategory) => {
    setActiveCategory(category);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const resetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const railPosts = railTab === 'latest' ? latestPosts : popularPosts;

  const renderEditorialCard = (
    post: BlogPost,
    layout: 'lead' | 'column' | 'standard' | 'horizontal' | 'banner'
  ) => {
    if (layout === 'horizontal' || layout === 'banner') {
      return (
        <article key={post.slug} className="group border-t border-[#E5E5E5] pt-7">
          <Link
            href={`/blogs/${post.slug}`}
            className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
          >
            <div
              className={`relative overflow-hidden rounded-md border border-[#E5E5E5] bg-[#F7F7F7] ${
                layout === 'banner'
                  ? 'sm:col-span-5 aspect-[16/10]'
                  : 'sm:col-span-5 aspect-[4/3]'
              }`}
            >
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>

            <div className="sm:col-span-7 flex flex-col justify-between space-y-3">
              <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em]">
                <span className="text-[#0E7490]">{post.category}</span>
                <span className="text-[#CCCCCC]">/</span>
                <span className="text-[#666666] font-medium">{post.readTime}</span>
              </div>

              <h3
                className={`font-bold tracking-tight text-[#111111] leading-snug group-hover:underline decoration-1 underline-offset-4 ${
                  layout === 'banner' ? 'text-2xl sm:text-3xl' : 'text-xl'
                }`}
              >
                {post.title}
              </h3>

              <p
                className={`text-sm text-[#555555] leading-relaxed ${
                  layout === 'banner' ? 'line-clamp-3 max-w-2xl' : 'line-clamp-3'
                }`}
              >
                {post.summary}
              </p>

              <div className="pt-1 flex items-center justify-between text-xs text-[#666666]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {post.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#111111] group-hover:translate-x-0.5 transition-transform">
                  Read Article <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        </article>
      );
    }

    return (
      <article key={post.slug} className="group border-t border-[#E5E5E5] pt-6 flex flex-col">
        <Link href={`/blogs/${post.slug}`} className="flex flex-col h-full">
          <div
            className={`relative w-full overflow-hidden rounded-md border border-[#E5E5E5] bg-[#F7F7F7] mb-5 ${
              layout === 'lead'
                ? 'aspect-[16/10]'
                : layout === 'column'
                ? 'aspect-[4/3]'
                : 'aspect-[16/10]'
            }`}
          >
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes={
                layout === 'lead'
                  ? '(max-width: 1024px) 100vw, 58vw'
                  : '(max-width: 768px) 100vw, 33vw'
              }
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>

          <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] mb-2.5">
            <span className="text-[#0E7490]">{post.category}</span>
          </div>

          <h3
            className={`font-bold tracking-tight text-[#111111] leading-snug mb-3 group-hover:underline decoration-1 underline-offset-4 ${
              layout === 'lead' ? 'text-2xl sm:text-3xl' : 'text-xl'
            }`}
          >
            {post.title}
          </h3>

          <p
            className={`text-sm text-[#555555] leading-relaxed mb-5 flex-1 ${
              layout === 'lead' ? 'line-clamp-3' : 'line-clamp-3'
            }`}
          >
            {post.summary}
          </p>

          <div className="pt-3 border-t border-[#F0F0F0] flex items-center justify-between text-xs text-[#666666]">
            <div className="flex items-center gap-3">
              <span>{post.publishedAt}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {post.readTime}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 font-semibold text-[#111111]">
              Read <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </Link>
      </article>
    );
  };

  return (
    <div className="bg-white text-[#111111] pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 1. Editorial Hero Section */}
        <header className="pb-12 border-b border-[#111111]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-10 border-b border-[#E5E5E5] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#666666]">
            <span>Acutix Journal</span>
            <span>Engineering · Artificial Intelligence · Design</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-[#111111] leading-[1.05]">
                Ideas. Insights. Innovation.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base text-[#555555] leading-relaxed">
                Essays, technical dispatches, and industry perspectives from Acutix Soft LLP on AI systems, cloud infrastructure, and modern software craft.
              </p>
            </div>
          </div>
        </header>

        {/* 2. Featured Article + Latest / Popular Editorial Rail */}
        {!isFiltering && (
          <section className="py-12 border-b border-[#E5E5E5]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              {/* Featured Story */}
              <article className="lg:col-span-8 group">
                <Link href={`/blogs/${featuredPost.slug}`} className="block">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-[#E5E5E5] bg-[#F7F7F7] mb-6">
                    <Image
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] mb-3">
                    <span className="bg-[#111111] text-white px-2.5 py-0.5 rounded-sm text-[10px]">
                      Featured
                    </span>
                    <span className="text-[#0E7490]">{featuredPost.category}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#111111] leading-[1.15] mb-4 group-hover:underline decoration-1 underline-offset-4">
                    {featuredPost.title}
                  </h2>

                  <p className="text-base text-[#555555] leading-relaxed mb-6 line-clamp-3 max-w-3xl">
                    {featuredPost.summary}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E5E5E5] text-xs text-[#666666]">
                    <div className="flex items-center gap-4 font-medium">
                      <span className="text-[#111111] font-semibold">
                        {featuredPost.author}
                      </span>
                      <span>·</span>
                      <span>{featuredPost.publishedAt}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {featuredPost.readTime}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#111111]">
                      Read Full Story <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </article>

              {/* Latest & Popular Sidebar Rail */}
              <aside className="lg:col-span-4 lg:border-l lg:border-[#E5E5E5] lg:pl-10 flex flex-col">
                <div
                  role="tablist"
                  aria-label="Latest and popular articles"
                  className="flex items-center gap-6 border-b border-[#E5E5E5] mb-6"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={railTab === 'latest'}
                    onClick={() => setRailTab('latest')}
                    className={`pb-3 text-xs font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer border-b-2 -mb-px ${
                      railTab === 'latest'
                        ? 'border-[#111111] text-[#111111]'
                        : 'border-transparent text-[#777777] hover:text-[#111111]'
                    }`}
                  >
                    Latest
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={railTab === 'popular'}
                    onClick={() => setRailTab('popular')}
                    className={`pb-3 text-xs font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer border-b-2 -mb-px ${
                      railTab === 'popular'
                        ? 'border-[#111111] text-[#111111]'
                        : 'border-transparent text-[#777777] hover:text-[#111111]'
                    }`}
                  >
                    Popular
                  </button>
                </div>

                <div className="divide-y divide-[#E5E5E5] flex-1">
                  {railPosts.map((item, idx) => (
                    <Link
                      key={item.slug}
                      href={`/blogs/${item.slug}`}
                      className="group block py-4 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-start gap-4">
                        <span className="font-mono text-xs font-semibold text-[#888888] pt-1">
                          0{idx + 1}
                        </span>
                        <div className="space-y-1.5">
                          <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#0E7490]">
                            {item.category}
                          </span>
                          <h3 className="text-sm font-bold text-[#111111] leading-snug group-hover:underline decoration-1 underline-offset-4">
                            {item.title}
                          </h3>
                          <p className="text-[11px] text-[#666666]">
                            {item.publishedAt} · {item.readTime}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </aside>
            </div>
          </section>
        )}

        {/* 3. Category Filters & Search Toolbar */}
        <section className="py-7 border-b border-[#E5E5E5] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
            {BLOG_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors duration-200 cursor-pointer border ${
                    isActive
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-white text-[#555555] border-[#D4D4D4] hover:border-[#111111] hover:text-[#111111]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#777777]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search articles..."
              aria-label="Search articles"
              className="w-full rounded-md border border-[#D4D4D4] bg-white pl-9 pr-9 py-2 text-sm text-[#111111] placeholder:text-[#888888] focus:border-[#111111] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#777777] hover:text-[#111111] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </section>

        {/* 4. Asymmetric Magazine Grid */}
        <section className="py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#555555]">
              {isFiltering
                ? `${filteredPosts.length} Matching ${
                    filteredPosts.length === 1 ? 'Article' : 'Articles'
                  }`
                : 'More Dispatches'}
            </h2>
            {isFiltering && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-[#111111] underline underline-offset-4 hover:text-[#0E7490] cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>

          {visiblePosts.length === 0 ? (
            <div className="rounded-lg border border-[#E5E5E5] py-16 px-6 text-center">
              <p className="text-lg font-bold text-[#111111] mb-2">
                No articles found
              </p>
              <p className="text-sm text-[#666666] mb-6">
                Try adjusting your search keywords or selecting another category.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center justify-center rounded-md bg-[#111111] px-5 py-2.5 text-xs font-semibold text-white hover:bg-black transition-colors cursor-pointer"
              >
                View All Articles
              </button>
            </div>
          ) : isFiltering ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {visiblePosts.map((post) => renderEditorialCard(post, 'standard'))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-12">
              {visiblePosts.map((post, idx) => {
                // Asymmetric editorial rhythm:
                // Row 1: 7-col lead + 5-col column
                // Row 2: 4-col + 4-col + 4-col
                // Row 3: 6-col horizontal + 6-col horizontal
                // Row 4: 12-col full-width banner
                if (idx === 0) {
                  return (
                    <div key={post.slug} className="md:col-span-7">
                      {renderEditorialCard(post, 'lead')}
                    </div>
                  );
                }
                if (idx === 1) {
                  return (
                    <div key={post.slug} className="md:col-span-5">
                      {renderEditorialCard(post, 'column')}
                    </div>
                  );
                }
                if (idx >= 2 && idx <= 4) {
                  return (
                    <div key={post.slug} className="md:col-span-4">
                      {renderEditorialCard(post, 'standard')}
                    </div>
                  );
                }
                if (idx === 5 || idx === 6) {
                  return (
                    <div key={post.slug} className="md:col-span-6">
                      {renderEditorialCard(post, 'horizontal')}
                    </div>
                  );
                }
                return (
                  <div key={post.slug} className="md:col-span-12">
                    {renderEditorialCard(post, 'banner')}
                  </div>
                );
              })}
            </div>
          )}

          {/* 5. Load More / Pagination Control */}
          {filteredPosts.length > 0 && (
            <div className="mt-14 pt-8 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs font-medium text-[#666666]">
                Showing {visiblePosts.length} of {filteredPosts.length}{' '}
                {isFiltering ? 'matching ' : ''}articles
              </p>

              {remainingCount > 0 ? (
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
                  className="inline-flex items-center gap-2 rounded-md border border-[#111111] bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] transition-colors duration-200 hover:bg-[#111111] hover:text-white cursor-pointer"
                >
                  <span>Load More Articles ({remainingCount} remaining)</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#888888]">
                  End of Edition
                </span>
              )}
            </div>
          )}
        </section>

        {/* 6. Refined Acutix Editorial Footer / Colophon Band */}
        <section className="mt-6 pt-10 border-t border-[#111111] flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-11 w-11 rounded-md bg-[#111111] p-2 flex items-center justify-center shrink-0">
              <Image
                src="/logo.png"
                alt="Acutix Logo"
                width={36}
                height={36}
                className="h-full w-auto object-contain"
              />
            </div>
            <div>
              <p className="text-sm font-bold text-[#111111]">
                Acutix Journal · Acutix Soft LLP
              </p>
              <p className="text-xs text-[#666666]">
                Engineering notes on scalable SaaS, AI workflows, and developer mentorship.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            <Link
              href="/products"
              className="text-[#555555] hover:text-[#111111] transition-colors"
            >
              Explore Products
            </Link>
            <span className="text-[#D4D4D4]">·</span>
            <Link
              href="/careers"
              className="text-[#555555] hover:text-[#111111] transition-colors"
            >
              Mentorship &amp; Careers
            </Link>
            <span className="text-[#D4D4D4]">·</span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#111111] px-4 py-2 text-white hover:bg-black transition-colors"
            >
              <span>Collaborate With Us</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default BlogPosts;
