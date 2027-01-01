import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalPath?: string;
  ogImage?: string;
  schema?: Record<string, any>;
}

/**
 * SEO Head Component - Updates document meta tags per page.
 * Place this at the top of each page component.
 * 
 * Usage:
 *   <SEOHead 
 *     title="Digital Growth Services Kenya | Imperial Enterprise"
 *     description="Strategic growth and digital services for Kenyan businesses..."
 *     keywords="digital growth services Kenya, business strategy Nairobi..."
 *     canonicalPath="/services"
 *   />
 */
export function SEOHead({ title, description, keywords, canonicalPath = "/", ogImage, schema }: SEOHeadProps) {
  useEffect(() => {
    // Update title
    document.title = title;

    // Helper to set or create meta tag
    const setMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    // Primary meta tags
    setMeta("description", description);
    setMeta("viewport", "width=device-width, initial-scale=1, maximum-scale=5");
    setMeta("charset", "utf-8");
    setMeta("robots", "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1");
    if (keywords) setMeta("keywords", keywords);

    // Canonical URL
    const fullUrl = `https://imperialenterprise.co.ke${canonicalPath}`;
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = fullUrl;

    // Open Graph
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:url", fullUrl, true);
    setMeta("og:type", "website", true);
    setMeta("og:locale", "en_KE", true);
    setMeta("og:site_name", "Imperial Enterprise Kenya", true);
    if (ogImage) setMeta("og:image", ogImage, true);

    // Twitter Card
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:url", fullUrl);
    if (ogImage) setMeta("twitter:image", ogImage);

    // Add schema markup
    if (schema) {
      let scriptEl = document.querySelector('script#imperial-page-schema[type="application/ld+json"]') as HTMLScriptElement | null;
      if (!scriptEl) {
        scriptEl = document.createElement("script");
        scriptEl.type = "application/ld+json";
        scriptEl.id = "imperial-page-schema";
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(schema);
    }
  }, [title, description, keywords, canonicalPath, ogImage, schema]);

  return null;
}

// ==============================================
// Pre-configured SEO data for each page
// Aggressive SEO optimization with keyword-rich titles, descriptions, and targeted keywords
// ==============================================
export const SEO_CONFIG = {
  home: {
    title: "Imperial Enterprise Kenya | Technology, Digital Growth & Innovation",
    description: "Imperial Enterprise Kenya helps SMEs, startups and brands grow through technology, digital transformation, software solutions, websites, SEO and online visibility.",
    keywords: "Imperial Enterprise Kenya, technology solutions Kenya, digital transformation Kenya, software development Kenya, digital growth Kenya, SEO services Kenya, website development Kenya, web design Nairobi, Google visibility Kenya, business automation Kenya, ecommerce development Kenya",
    canonicalPath: "/",
  },
  services: {
    title: "Technology & Digital Growth Services Kenya | Imperial Enterprise",
    description: "Explore Imperial Enterprise technology and digital growth services for Kenyan businesses, including website development, SEO, online visibility, digital transformation and practical business systems.",
    keywords: "technology services Kenya, digital transformation Kenya, website development Kenya, SEO services Kenya, digital marketing Kenya, online visibility Nairobi, business automation Kenya, software solutions Kenya, SME digital growth",
    canonicalPath: "/services",
  },
  about: {
    title: "About Imperial Enterprise Kenya | Technology & Digital Growth",
    description: "Learn about Imperial Enterprise Kenya, a technology and digital growth business helping SMEs, startups and brands with digital transformation, software solutions and online visibility.",
    keywords: "Imperial Enterprise Kenya about, technology company Kenya, digital growth company Nairobi, digital transformation Kenya, software solutions Kenya, online visibility services",
    canonicalPath: "/about",
  },
  portfolio: {
    title: "Digital Projects & Case Studies | Imperial Enterprise Kenya",
    description: "Explore selected digital projects and work from Imperial Enterprise Kenya across website development, SEO, online visibility and business technology.",
    keywords: "Imperial Enterprise portfolio, website development projects Kenya, SEO case studies Kenya, digital transformation projects, business technology solutions Kenya",
    canonicalPath: "/portfolio",
  },
  contact: {
    title: "Contact Imperial Enterprise Kenya | Start a Digital Project",
    description: "Contact Imperial Enterprise Kenya to discuss website development, SEO, digital transformation, software solutions and digital growth for your business.",
    keywords: "contact Imperial Enterprise Kenya, website developer Nairobi, SEO services Kenya, digital transformation consultation, software solutions Kenya",
    canonicalPath: "/contact",
  },
} as const;
