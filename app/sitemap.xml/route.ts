import { NextResponse } from 'next/server';
import { getAllBlogPosts } from '@/lib/blogger';

const BASE_URL = 'https://www.acutixsoft.com';

const staticRoutes = [
  { path: '/', priority: '1.0' },
  { path: '/products', priority: '0.9' },
  { path: '/products/ferticare', priority: '0.9' },
  { path: '/products/thai-seyali', priority: '0.9' },
  { path: '/products/aculabs', priority: '0.9' },
  { path: '/products/acucare', priority: '0.9' },
  { path: '/products/gympad', priority: '0.8' },
  { path: '/products/boxcare', priority: '0.8' },
  { path: '/products/motorconsult', priority: '0.8' },
  { path: '/services', priority: '0.8' },
  { path: '/collaborations', priority: '0.8' },
  { path: '/about', priority: '0.8' },
  { path: '/blogs', priority: '0.9' },
  { path: '/careers', priority: '0.7' },
  { path: '/contact', priority: '0.7' },
];

export const GET = async () => {
  const posts = await getAllBlogPosts();

  const urls = [
    ...staticRoutes.map(
      (route) => `  <url>
    <loc>${BASE_URL}${route.path}</loc>
    <priority>${route.priority}</priority>
  </url>`
    ),
    ...posts.map(
      (post) => `  <url>
    <loc>${BASE_URL}/blogs/${post.slug}</loc>
    <priority>0.7</priority>
  </url>`
    ),
  ].join('\n');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
};
