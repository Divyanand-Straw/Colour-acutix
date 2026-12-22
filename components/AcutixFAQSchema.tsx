import React from 'react';

export default function AcutixFAQSchema() {
  const faqData = {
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
  };

 return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
    />
  );
}