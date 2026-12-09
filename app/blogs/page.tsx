import type { Metadata } from 'next';
import BlogPosts from '@/components/BlogPosts';

export const metadata: Metadata = {
  title: 'Acutix Journal | Ideas. Insights. Innovation.',
  description:
    'Editorial insights on AI systems, cloud engineering, software architecture, and emerging tech talent from Acutix Soft LLP.',
};

export default function Blogs() {
  return (
    <div className="bg-white text-[#111111] min-h-screen">
      <BlogPosts />
    </div>
  );
}
