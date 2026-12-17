import type { Metadata } from 'next';
import Script from 'next/script';
import BlogPosts from '@/components/BlogPosts';

export const metadata: Metadata = {
  title: 'Acutix Journal & Engineering Blog',
  description:
    'Technical articles on AI systems, AIOps, cloud engineering, software architecture, technical SEO, and engineering practices from Acutix Soft LLP.',
  alternates: {
    canonical: '/blogs',
  },
  openGraph: {
    title: 'Acutix Journal | Engineering & AI Insights',
    description:
      'Articles on AI systems, cloud infrastructure, software architecture, and technical SEO from Acutix Soft LLP.',
    url: '/blogs',
  },
};

const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Acutix Journal',
  url: 'https://www.acutixsoft.com/blogs',
  publisher: {
    '@type': 'Organization',
    name: 'Acutix Soft LLP',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.acutixsoft.com/' },
    { '@type': 'ListItem', position: 2, name: 'Blogs', item: 'https://www.acutixsoft.com/blogs' },
  ],
};

export default function Blogs() {
  return (
    <div className="bg-white text-[#111111] min-h-screen">
      <Script
        id="schema-blog"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <Script
        id="schema-blog-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BlogPosts />
    </div>
  );
}
