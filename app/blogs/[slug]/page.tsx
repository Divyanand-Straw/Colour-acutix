import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import { blogPosts, getBlogBySlug } from '@/lib/blogPosts';
import {
  CopyArticleLinkButton,
  ReadingProgressBar,
} from '@/components/BlogArticleClient';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return { title: 'Article Not Found | Acutix Journal' };
  }
  return {
    title: post.title,
    description: post.summary.slice(0, 155),
    alternates: {
      canonical: `/blogs/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | Acutix Journal`,
      description: post.summary.slice(0, 155),
      url: `/blogs/${post.slug}`,
      type: 'article',
      images: [post.image],
    },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => {
      const aMatch = a.category === post.category ? 0 : 1;
      const bMatch = b.category === post.category ? 0 : 1;
      return aMatch - bMatch;
    })
    .slice(0, 3);

  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.summary,
    image: `https://www.acutixsoft.com${post.image}`,
    url: `https://www.acutixsoft.com/blogs/${post.slug}`,
    publisher: {
      '@type': 'Organization',
      name: 'Acutix Soft LLP',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.acutixsoft.com/logo.png',
      },
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.acutixsoft.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blogs', item: 'https://www.acutixsoft.com/blogs' },
      { '@type': 'ListItem', position: 3, name: post.title, item: `https://www.acutixsoft.com/blogs/${post.slug}` },
    ],
  };

  return (
    <article className="bg-white text-[#111111] min-h-screen pt-32 pb-24">
      <Script
        id={`schema-blog-posting-${post.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <Script
        id={`schema-blog-breadcrumb-${post.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ReadingProgressBar />

      {/* Top Back Navigation & Header */}
      <header className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#555555] hover:text-[#111111] transition-colors mb-10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Articles</span>
        </Link>

        <div className="space-y-5">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#0E7490]">
            {post.category}
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111111] leading-[1.12]">
            {post.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#555555] leading-relaxed max-w-3xl">
            {post.summary}
          </p>

          {/* Editorial Meta Strip */}
          <div className="pt-6 pb-8 border-t border-b border-[#E5E5E5] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <div>
                <span className="block font-semibold text-[#111111]">
                  {post.author}
                </span>
                <span className="block text-xs text-[#666666]">
                  {post.authorRole}
                </span>
              </div>

              <span className="hidden sm:inline-block h-6 w-px bg-[#E5E5E5]" />

              <div className="flex items-center gap-4 text-xs font-medium text-[#555555]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {post.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readTime}
                </span>
              </div>
            </div>

            <CopyArticleLinkButton />
          </div>
        </div>
      </header>

      {/* Cover Image */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 my-10 sm:my-14">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#E5E5E5] bg-[#F7F7F7]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>
      </div>

      {/* Article Prose */}
      <div className="mx-auto max-w-2xl px-4 sm:px-6 space-y-10">
        {post.sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-[#111111]">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph, pIdx) => (
              <p
                key={pIdx}
                className="text-[17px] leading-[1.8] text-[#262626]"
              >
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        {/* Key Takeaways Callout */}
        <aside className="border-t border-b border-[#E5E5E5] py-8 my-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#111111] mb-4">
            Key Takeaways
          </p>
          <ul className="space-y-3 border-l-2 border-[#111111] pl-5">
            {post.takeaways.map((item, idx) => (
              <li
                key={idx}
                className="text-sm sm:text-base text-[#333333] leading-relaxed"
              >
                {item}
              </li>
            ))}
          </ul>
        </aside>

        {/* Bottom Editorial CTA */}
        <div className="rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0E7490] mb-1">
              Acutix Engineering
            </p>
            <p className="text-base font-bold text-[#111111]">
              Building scalable SaaS or AI workflows for your team?
            </p>
            <div className="mt-2 flex flex-wrap gap-4 text-xs font-semibold text-[#555555]">
              <Link href="/services" className="hover:text-[#111111] underline underline-offset-4">
                Explore Services
              </Link>
              <Link href="/products" className="hover:text-[#111111] underline underline-offset-4">
                View SaaS Products
              </Link>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#111111] px-5 py-2.5 text-xs font-semibold text-white hover:bg-black transition-colors shrink-0"
          >
            <span>Talk to Us</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Continue Reading / Related Articles */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mt-20 pt-14 border-t border-[#E5E5E5]">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-[#111111]">
            Continue Reading
          </h2>
          <Link
            href="/blogs"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] hover:underline underline-offset-4"
          >
            All Articles →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relatedPosts.map((rel) => (
            <Link
              key={rel.slug}
              href={`/blogs/${rel.slug}`}
              className="group block border-t border-[#E5E5E5] pt-5"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-[#E5E5E5] bg-[#F7F7F7] mb-4">
                <Image
                  src={rel.image}
                  alt={rel.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#0E7490] mb-2">
                {rel.category}
              </span>
              <h3 className="text-lg font-bold text-[#111111] leading-snug mb-2 group-hover:underline decoration-1 underline-offset-4">
                {rel.title}
              </h3>
              <p className="text-xs text-[#666666]">
                {rel.publishedAt} · {rel.readTime}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}

