import React from 'react';
import { siteData } from '@/config/siteData';

export function StructuredData() {
  const schemaOrgData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': `${siteData.seo.siteUrl}/#organization`,
        name: siteData.institute.name,
        legalName: siteData.institute.name,
        url: siteData.seo.siteUrl,
        logo: `${siteData.seo.siteUrl}${siteData.institute.logoUrl}`,
        founder: {
          '@type': 'Person',
          name: siteData.founder.name,
          jobTitle: siteData.founder.title,
          description: siteData.founder.bioShort,
        },
        foundingDate: `${siteData.institute.estYear}`,
        description: siteData.institute.subTagline,
        telephone: siteData.contact.primaryPhone,
        // email: siteData.contact.email,
        address: siteData.branches.map((b) => ({
          '@type': 'PostalAddress',
          streetAddress: b.address,
          addressLocality: b.city,
          addressCountry: 'IN',
        })),
        sameAs: [
          siteData.contact.whatsappGroupUrl,
          siteData.contact.whatsappChannelUrl,
        ],
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${siteData.seo.siteUrl}/#localbusiness`,
        name: siteData.institute.name,
        image: `${siteData.seo.siteUrl}${siteData.institute.logoUrl}`,
        telephone: siteData.contact.primaryPhone,
        // email: siteData.contact.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteData.branches[0].address,
          addressLocality: siteData.branches[0].city,
          addressCountry: 'IN',
        },
        openingHours: 'Mo-Sa 08:00-20:00, Su 09:00-13:00',
        priceRange: '₹₹',
      },
      {
        '@type': 'Person',
        '@id': `${siteData.seo.siteUrl}/#founder`,
        name: siteData.founder.name,
        jobTitle: siteData.founder.title,
        worksFor: {
          '@type': 'EducationalOrganization',
          name: siteData.institute.name,
        },
        almaMater: 'Gold Medalist Physics',
        knowsAbout: [
          'Physics Education',
          'Academic Coaching',
          'Board Exam Preparation',
          'Pedagogy',
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrgData) }}
    />
  );
}
