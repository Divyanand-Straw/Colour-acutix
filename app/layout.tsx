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
    default: 'Acutix Soft LLP | Healthcare Software, Fertility Clinic & SaaS Engineering',
    template: '%s | Acutix Soft LLP',
  },
  description:
    'Acutix Soft LLP engineers healthcare software platforms (FertiCare IVF & Fertility EMR, Thai Seyali patient app, AcuLabs diagnostics LIS, Acucare), enterprise SaaS (GymPad, Box Care, MotorConsult), custom cloud/AI applications, and SEO solutions in Chennai.',
  keywords: [
    'healthcare software development company Chennai',
    'fertility centre management software',
    'IVF clinic management software India',
    'diagnostic laboratory information system AcuLabs',
    'patient mobile app fertility clinic',
    'enterprise SaaS engineering company',
    'digital marketing and SEO solutions healthcare',
    'Acutix Soft LLP',
    'FertiCare',
    'Acucare',
  ],
  alternates: {
    canonical: 'https://www.acutixsoft.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.acutixsoft.com',
    siteName: 'Acutix Soft LLP',
    title: 'Acutix Soft LLP | Healthcare Software & Enterprise SaaS Engineering',
    description:
      'Specialized healthcare platforms (FertiCare, Thai Seyali, AcuLabs, Acucare), commercial SaaS products (GymPad, Box Care), and digital transformation services.',
  },
  verification: {
    google: '7B92EabZ6IiowvMgLcEWulas2Z7nOG5o8AIbYRU_IXA',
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

        <GoogleAnalyticsTracker />
        <Header />
        <main>{children}</main>
        <Script
          id="faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "What healthcare software products does Acutix Soft LLP offer?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Acutix offers specialized healthcare SaaS and mobile platforms including FertiCare for fertility and IVF clinic management, Thai Seyali as a connected patient mobile app for ASCAS Fertility Clinic, AcuLabs for diagnostic laboratory operations, and Acucare for modern clinic workflow and patient administration."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How does FertiCare support fertility clinics and IVF laboratories?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "FertiCare unifies patient registration, IVF, ICSI, IUI, and ovulation induction workflows, inpatient bed tracking, operation theatre coordination, digital embryology and andrology registers, pharmacy billing, and multi-branch reporting in one centralized platform."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Does Acutix build custom SaaS platforms beyond healthcare?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Beyond healthcare, Acutix engineers commercial SaaS and enterprise solutions including GymPad for fitness centers and trainer scheduling, Box Care for custom corrugated packaging e-commerce, MotorConsult for motor insurance workflow management, plus bespoke web, mobile, and cloud applications tailored to client operations."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What software development and digital growth services do you provide?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We deliver Custom Software Development, Website & Next.js Portal Engineering, Flutter & React Native Mobile Apps, AWS & Azure Cloud Infrastructure, AI & Workflow Automation, and Digital Marketing & SEO Solutions to help businesses streamline operations and grow online."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Can Acutix integrate new software or portals with our existing systems?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Our engineering and FDE teams specialize in API integrations, structured data migrations, and legacy workflow modernization so your new portals, billing tools, or reporting dashboards connect cleanly with your existing operational systems."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How do you handle application security, privacy, and post-launch support?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We enforce role-based access controls, encrypted data handling, audit trails, and ongoing technical support packages covering monitoring, updates, and continuous improvements after launch."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How does Acutix collaborate with universities and engineering colleges?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Through formal Memorandums of Understanding (MoUs) with institutions such as VISTAS – Vels Institute of Science, Technology and Advanced Studies, JIT – Jeppiaar Institute of Technology, SRM Valliammai Engineering College, and S.A. Engineering College, we conduct internships, guest lectures, and Tech Meetups & Events."
                  }
                }
              ]
            })
          }}
        />
        <Footer />
      </body>
    </html>
  );
}