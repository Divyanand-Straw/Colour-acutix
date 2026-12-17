import { NextResponse } from 'next/server';
import { PRODUCTS_LANDING_DATA } from '@/data/productsLanding';
import { blogPosts } from '@/lib/blogPosts';

const BASE_URL = 'https://www.acutixsoft.com';

export const GET = async () => {
  const staticRoutes = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/about', priority: '0.8', changefreq: 'monthly' },
    { path: '/services', priority: '0.9', changefreq: 'weekly' },
    { path: '/products', priority: '0.9', changefreq: 'weekly' },
    { path: '/collaborations', priority: '0.7', changefreq: 'monthly' },
    { path: '/careers', priority: '0.7', changefreq: 'weekly' },
    { path: '/blogs', priority: '0.8', changefreq: 'weekly' },
    { path: '/contact', priority: '0.8', changefreq: 'monthly' },
  ];

  const productRoutes = Object.keys(PRODUCTS_LANDING_DATA).map((slug) => ({
    path: `/products/${slug}`,
    priority: '0.8',
    changefreq: 'monthly',
  }));

  const blogRoutes = blogPosts.map((post) => ({
    path: `/blogs/${post.slug}`,
    priority: '0.7',
    changefreq: 'monthly',
  }));

  const allRoutes = [...staticRoutes, ...productRoutes, ...blogRoutes];

  const urlsXml = allRoutes
    .map(
      (route) => `  <url>
    <loc>${BASE_URL}${route.path}</loc>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
    )
    .join('\n');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
};
