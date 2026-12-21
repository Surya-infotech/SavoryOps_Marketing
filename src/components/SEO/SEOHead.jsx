import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext.jsx';
import multilingualKeywords from '../../data/multilingualKeywords.json';

/**
 * SEOHead Component
 * Programmatically manages <head> meta tags and structured JSON-LD schema markup.
 */
const SEOHead = ({
  title,
  description,
  keywords = [],
  primaryKeyword,
  faqs = [],
  canonicalUrl,
  ogImage = '/Web_Logo.png',
  ogImageAlt = 'SavoryOps 7-Platform White-Label Restaurant Management SaaS',
  schemaType = 'SoftwareApplication',
  noindex = false,
  authorName = 'Suraj Dholakiya',
  datePublished,
  dateModified
}) => {
  const location = useLocation();
  const { language } = useLanguage();
  const normalizedPath =
    location.pathname.length > 1 ? location.pathname.replace(/\/+$/, '').toLowerCase() : '/';
  const currentUrl = canonicalUrl || `https://savoryops.com${normalizedPath}`;
  const resolvedOgImage = ogImage
    ? ogImage.startsWith('http')
      ? ogImage
      : `https://savoryops.com${ogImage.startsWith('/') ? '' : '/'}${ogImage}`
    : 'https://savoryops.com/Web_Logo.png';

  useEffect(() => {
    // Determine active language data
    const langData = multilingualKeywords[language] || multilingualKeywords['English'];
    const activeLangCode = langData?.langCode || 'en';

    // Update <html lang="..."> attribute dynamically
    document.documentElement.lang = activeLangCode;

    // 1. Update Title Tag
    const resolvedTitle = title || langData?.metaTitle || document.title;
    if (resolvedTitle) {
      document.title = resolvedTitle;
    }

    // Helper function to update or create meta tags
    const setMetaTag = (selector, nameAttr, nameValue, content) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(nameAttr, nameValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Standard Meta Tags with Multilingual Keyword Merging
    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    const resolvedDescription = description || langData?.metaDescription || '';
    if (resolvedDescription) {
      setMetaTag('meta[name="description"]', 'name', 'description', resolvedDescription);
    }

    const pageKeywords = Array.isArray(keywords)
      ? keywords
      : typeof keywords === 'string' && keywords.length > 0
      ? [keywords]
      : [];

    const localizedKeywords = langData?.primaryKeywords || [];
    const mergedKeywords = Array.from(new Set([...pageKeywords, ...localizedKeywords]));

    if (mergedKeywords.length > 0) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', mergedKeywords.join(', '));
    }

    // 3. Open Graph Tags
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title || document.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', resolvedDescription);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', currentUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', resolvedOgImage);
    setMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', ogImageAlt);
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', 'SavoryOps');
    setMetaTag('meta[property="og:locale"]', 'property', 'og:locale', 'en_US');
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', schemaType === 'Article' ? 'article' : 'website');

    // 4. Twitter Card Tags
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title || document.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', resolvedDescription);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedOgImage);
    setMetaTag('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', ogImageAlt);

    // 5. Canonical Link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);

    // 5b. Canonical Hreflang Tags (English + x-default matching served page content)
    const supportedLangs = [
      { code: 'en', lang: 'en' },
      { code: 'x-default', lang: 'en' }
    ];

    supportedLangs.forEach(({ code }) => {
      let hreflangTag = document.querySelector(`link[rel="alternate"][hreflang="${code}"]`);
      if (!hreflangTag) {
        hreflangTag = document.createElement('link');
        hreflangTag.setAttribute('rel', 'alternate');
        hreflangTag.setAttribute('hreflang', code);
        document.head.appendChild(hreflangTag);
      }
      hreflangTag.setAttribute('href', currentUrl);
    });

    // 6. JSON-LD Structured Schema Injection
    const schemaId = 'dynamic-seo-jsonld';
    let scriptTag = document.getElementById(schemaId);
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = schemaId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    const schemas = [];

    if (schemaType === 'Article' || schemaType === 'BlogPosting') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        'headline': title || document.title,
        'description': resolvedDescription,
        'image': resolvedOgImage,
        'author': {
          '@type': 'Person',
          'name': authorName || 'Suraj Dholakiya',
          'jobTitle': 'Founder & Software Engineer',
          'url': 'https://www.linkedin.com/in/surajdholakiya',
          'sameAs': [
            'https://www.linkedin.com/in/surajdholakiya',
            'https://savoryops.com/about-us'
          ]
        },
        'publisher': {
          '@type': 'Organization',
          'name': 'SavoryOps',
          'url': 'https://savoryops.com',
          'logo': {
            '@type': 'ImageObject',
            'url': 'https://savoryops.com/logo.png',
            'width': '512',
            'height': '512'
          }
        },
        'datePublished': datePublished ? new Date(datePublished).toISOString() : '2025-08-15T00:00:00Z',
        'dateModified': dateModified ? new Date(dateModified).toISOString() : new Date().toISOString().split('T')[0] + 'T00:00:00Z',
        'mainEntityOfPage': {
          '@type': 'WebPage',
          '@id': currentUrl
        },
        'keywords': mergedKeywords.join(', ')
      });
    } else if (schemaType === 'ContactPage') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        'name': title || 'Contact SavoryOps White-Label Desk',
        'description': resolvedDescription,
        'url': currentUrl,
        'mainEntity': {
          '@type': 'Organization',
          'name': 'SavoryOps',
          'url': 'https://savoryops.com/',
          'email': 'info@savoryops.com',
          'telephone': '+917621908664'
        }
      });
    } else {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        'name': 'SavoryOps',
        'alternateName': ['SavoryOps SaaS', 'SavoryOps White-Label Restaurant SaaS', 'SavoryOps POS'],
        'applicationCategory': 'RestaurantManagementApplication',
        'softwareVersion': '4.0.8',
        'operatingSystem': 'Web, Cloud, iOS, Android',
        'url': 'https://savoryops.com/',
        'image': resolvedOgImage,
        'description': resolvedDescription || '7-platform white-label restaurant management SaaS and unencrypted source code suite.',
        'featureList': [
          'AI Operations Copilot Drawer, Insights Hub (1-Click POs), Menu/Campaign Copywriter & Gemini/OpenAI Admin Config',
          'POS AI Upsell Strip & Diner Natural-Language AI Smart Dish Search + Cart Pairings',
          'Multi-Tenant Super Admin SaaS Panel with MRR/ARR Analytics, Paid Add-ons & Audit Diffs',
          'Barcode & EAN-13 Scale Web POS with Tare-Weight Selling (kg/g/lb) & Split-Tender Checkout',
          'Barcode Label Studio (40x30-100x50mm Thermal, ZPL Network & Web Bluetooth Printing)',
          'Zero-Login Public POS, Public KDS & 0ms BroadcastChannel Customer Facing Display (CFD)',
          'Physical Inventory Stock Counts with Blind Audits & Offline Mobile Camera Scanning',
          'Recipe & Add-on BOM Auto-Deduction, Vendor POs, Stock Transfers & Wastage Audits',
          'Built-In HRMS (Shift Templates, Weekly Schedules, POS PIN Time Clock & Payroll Runs)',
          'VIP Memberships, Loyalty Rewards, Signed-QR Gift Cards, Cashback Wallets & Coupons',
          'Customer 360 CRM Profiles (PDF Export) & Live Staff Guest Insight Strip',
          'Interactive 2D Floor Plan Designer, Reservation Deposits & Pay-by-QR Payment Links',
          'Dedicated Custom-Domain Restaurant Websites with OrderPayBillModal & 0% Commission',
          '40 Built-In Owner Reports, AWS Route 53 Auto-DNS & Meta WhatsApp Cloud API v21.0'
        ],
        'sameAs': [
          'https://reviews.capterra.com/products/new/cd4941f7-7adc-4ad9-8652-6766cd4e284d/',
          'https://www.trustpilot.com/review/savoryops.com',
          'https://www.linkedin.com/company/savoryops/',
          'https://www.instagram.com/savoryops'
        ],
        'offers': {
          '@type': 'Offer',
          'price': '0.00',
          'priceCurrency': 'USD',
          'name': 'Interactive Live Demo & White-Label Source Code Licensing'
        },
        'aggregateRating': {
          '@type': 'AggregateRating',
          'ratingValue': '4.9',
          'ratingCount': '128',
          'bestRating': '5',
          'worstRating': '1'
        }
      });
    }

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': (() => {
        const pathSegments = location.pathname.split('/').filter(Boolean);
        const formatSegment = (seg) => {
          if (seg === 'platforms') return '7-Platform Explorer';
          if (seg === 'contact-us') return 'Contact Us';
          return seg.charAt(0).toUpperCase() + seg.slice(1);
        };
        if (pathSegments.length === 0) {
          return [
            {
              '@type': 'ListItem',
              'position': 1,
              'name': 'Home',
              'item': 'https://savoryops.com/'
            }
          ];
        }
        if (pathSegments.length === 1) {
          return [
            {
              '@type': 'ListItem',
              'position': 1,
              'name': 'Home',
              'item': 'https://savoryops.com/'
            },
            {
              '@type': 'ListItem',
              'position': 2,
              'name': formatSegment(pathSegments[0]),
              'item': currentUrl
            }
          ];
        }
        return [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://savoryops.com/'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': formatSegment(pathSegments[0]),
            'item': `https://savoryops.com/${pathSegments[0]}`
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': primaryKeyword || formatSegment(pathSegments[1]),
            'item': currentUrl
          }
        ];
      })()
    });

    if (faqs && faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': faqs.map(faq => ({
          '@type': 'Question',
          'name': faq.question,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.answer
          }
        }))
      });
    }

    scriptTag.textContent = JSON.stringify(schemas, null, 2);

    return () => {
      // Cleanup dynamically injected schema when navigating away
      if (scriptTag && scriptTag.parentNode) {
        scriptTag.parentNode.removeChild(scriptTag);
      }
    };
  }, [title, description, keywords, primaryKeyword, faqs, currentUrl, resolvedOgImage, ogImageAlt, schemaType, noindex, authorName, datePublished, dateModified, language, location.pathname]);

  return null;
};

export default SEOHead;