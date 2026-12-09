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

  return {
    title: product.seoTitle,
    description: product.seoDescription,
    alternates: {
      canonical: product.canonicalPath,
    },
    openGraph: {
      title: product.seoTitle,
      description: product.seoDescription,
      url: product.canonicalPath,
      type: 'website',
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
      <ProductLandingView product={product} />
    </>
  );
}
