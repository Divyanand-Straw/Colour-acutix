import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import ProductLandingView from '@/components/products/ProductLandingView';
import {
  PRODUCTS_LANDING_DATA,
  type ProductSlug,
} from '@/data/productsLanding';

const VALID_SLUGS = Object.keys(PRODUCTS_LANDING_DATA) as ProductSlug[];

export function generateStaticParams() {
  return VALID_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS_LANDING_DATA[slug as ProductSlug];
  if (!product) {
    return { title: 'Product Not Found | Acutix' };
  }

  const cleanTitle = product.seoTitle.replace(/\s*\|\s*Acutix$/i, '');

  return {
    title: cleanTitle,
    description: product.seoDescription,
    alternates: {
      canonical: product.canonicalPath,
    },
    openGraph: {
      title: `${cleanTitle} | Acutix Soft LLP`,
      description: product.seoDescription,
      url: product.canonicalPath,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${cleanTitle} | Acutix Soft LLP`,
      description: product.seoDescription,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS_LANDING_DATA[slug as ProductSlug];

  if (!product) {
    notFound();
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: product.faqs.items.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    applicationCategory: product.applicationCategory ?? 'BusinessApplication',
    operatingSystem: product.operatingSystem ?? 'Web',
    description: product.seoDescription,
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
      { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://www.acutixsoft.com/products' },
      { '@type': 'ListItem', position: 3, name: product.name, item: `https://www.acutixsoft.com${product.canonicalPath}` },
    ],
  };

  return (
    <>
      <Script
        id={`schema-software-${product.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <Script
        id={`schema-faq-${product.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Script
        id={`schema-breadcrumb-${product.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ProductLandingView product={product} />
    </>
  );
}
