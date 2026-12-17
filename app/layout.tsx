import React from 'react';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GoogleAnalyticsTracker from '@/components/GoogleAnalytics';
import { GA_MEASUREMENT_ID, GTM_ID } from '@/lib/analytics';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.acutixsoft.com'),
  title: {
    default: 'Acutix Soft LLP | Custom Software, SaaS & AI Solutions',
    template: '%s | Acutix Soft LLP',
  },
  description:
    'Acutix Soft LLP is a Chennai-based software engineering company building custom web and mobile applications, cloud infrastructure, AI automation, and domain-specific SaaS platforms.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Acutix Soft LLP',
    title: 'Acutix Soft LLP | Custom Software, SaaS & AI Solutions',
    description:
      'Custom software engineering, SaaS platforms, cloud infrastructure, and AI automation built for modern businesses.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Acutix Soft LLP | Custom Software, SaaS & AI Solutions',
    description:
      'Custom software engineering, SaaS platforms, cloud infrastructure, and AI automation built for modern businesses.',
  },
  verification: {
    google: '7B92EabZ6IiowvMgLcEWulas2Z7nOG5o8AIbYRU_IXA',
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Acutix Soft LLP',
  url: 'https://www.acutixsoft.com',
  logo: 'https://www.acutixsoft.com/logo.png',
  email: 'contact@acutixsoft.com',
  telephone: '+91-6369936706',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No: 4/110, 4th Cross, Kalathumettu Street, Kottivakkam',
    addressLocality: 'Chennai',
    postalCode: '600041',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.linkedin.com/company/acutix-soft-llp/',
    'https://www.instagram.com/acutixsoft',
  ],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Acutix Soft LLP',
  url: 'https://www.acutixsoft.com',
  publisher: {
    '@type': 'Organization',
    name: 'Acutix Soft LLP',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        {/* Google Tag Manager */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `,
          }}
        />

        {/* Google tag (gtag.js) - GA4 */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}');
            `,
          }}
        />

        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />

        <GoogleAnalyticsTracker />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
