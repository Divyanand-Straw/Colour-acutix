import type { Metadata } from 'next';
import BlogPosts from '@/components/BlogPosts';
import { getAllBlogPosts } from '@/lib/blogger';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Acutix Journal | Healthcare Software, AI & SaaS Engineering Insights',
  description:
    'Read articles on fertility healthcare software, diagnostic lab automation, cloud infrastructure, digital marketing SEO, AI systems, and engineering mentorship from Acutix Soft LLP.',
  alternates: {
    canonical: 'https://www.acutixsoft.com/blogs',
  },
  openGraph: {
    title: 'Acutix Journal | Ideas. Insights. Innovation.',
    description:
      'Healthcare software, IVF EMR workflows, cloud architecture, AI automation, and engineering insights from Acutix Soft LLP.',
    url: 'https://www.acutixsoft.com/blogs',
  },
};

export default async function Blogs() {
  const posts = await getAllBlogPosts();

  return (
    <div className="bg-white text-[#111111] min-h-screen">
      <BlogPosts posts={posts} />
    </div>
  );
}
