import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation, useMatch } from "react-router-dom";

const DEFAULT_SEO = {
  title: "Nexston Corporations Pvt Ltd | AI, Software & Digital Engineering Company",
  description:
    "Nexston Corporations Pvt Ltd builds AI-powered platforms, custom software, web applications, and digital engineering solutions for growth-focused businesses.",
  keywords:
    "Nexston, Nexston Corporations Pvt Ltd, nexston.in, AI development company, software development company, digital engineering company, custom software, web development, business automation, Kerala technology company",
  og_title: "Nexston Corporations Pvt Ltd | AI, Software & Digital Engineering Company",
  og_description:
    "Nexston Corporations Pvt Ltd builds AI-powered platforms, custom software, web applications, and digital engineering solutions for growth-focused businesses.",
  og_image: "/whatsapp-preview.jpg",
  canonical_url: "",
  robots: "index,follow",
};

const STATIC_ROUTE_FALLBACK = {
  "/": {
    title: "Nexston Corporations Pvt Ltd | AI, Software & Digital Engineering Company",
    description:
      "Nexston Corporations Pvt Ltd delivers AI-powered solutions, custom software development, digital engineering, and business technology services in India.",
    keywords:
      "Nexston, Nexston Corporations Pvt Ltd, AI solutions company, software company in India, digital engineering services, custom software development, web development company",
  },
  "/about": {
    title: "About Us | Nexston Corporations Pvt Ltd",
    description:
      "Learn about Nexston Corporations Pvt Ltd, our expertise in AI, software development, digital engineering, and the business ecosystem we are building.",
    keywords:
      "About Nexston, Nexston company profile, AI company in India, software company in Kerala, digital engineering company, Nexston Corporations Pvt Ltd",
  },
  "/internship": {
    title: "Internship Programs | Nexston",
    description: "Explore industry-level internship programs and career tracks.",
  },
  "/aboutus": {
    title: "About Us | Nexston Corporations Pvt Ltd",
    description:
      "Learn about Nexston Corporations Pvt Ltd, our expertise in AI, software development, digital engineering, and the business ecosystem we are building.",
    keywords:
      "About Nexston, Nexston company profile, AI company in India, software company in Kerala, digital engineering company, Nexston Corporations Pvt Ltd",
    canonical_url: `${window.location.origin}/about`,
  },
  "/products": {
    title: "Products | Nexston Corporations Pvt Ltd",
    description:
      "Explore Nexston products and digital solutions built for growth, automation, AI workflows, and modern business operations.",
    keywords:
      "Nexston products, AI products, SaaS products, business automation tools, digital product suite, software products by Nexston",
  },
  "/contact": {
    title: "Contact Us | Nexston Corporations Pvt Ltd",
    description:
      "Contact Nexston Corporations Pvt Ltd for AI solutions, software development, web development, digital engineering, and business technology partnerships.",
    keywords:
      "Contact Nexston, Nexston contact us, software company contact, AI development company contact, digital engineering company India",
  },
  "/jobs": {
    title: "Jobs | Nexston",
    description: "Explore current opportunities and openings at Nexston.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Nexston",
    description: "Read Nexston privacy policy.",
    robots: "noindex,nofollow,noarchive",
  },
  "/refund-policy": {
    title: "Cancellation & Refund Policy | Nexston",
    description: "Read Nexston cancellation and refund policy.",
    robots: "noindex,nofollow,noarchive",
  },
  "/terms-and-conditions": {
    title: "Terms and Conditions | Nexston",
    description: "Read Nexston terms and conditions.",
  },
};

function withFallback(pathname, payload) {
  const fallback = STATIC_ROUTE_FALLBACK[pathname] || {};
  return {
    ...DEFAULT_SEO,
    ...fallback,
    ...payload,
  };
}

export default function RouteSeo() {
  const { pathname } = useLocation();
  const normalizedPath = pathname === "/" ? "/" : pathname.toLowerCase();
  const courseMatch = useMatch("/course/:id");
  const jobMatch = useMatch("/jobs/:id");
  const [seo, setSeo] = useState(withFallback(normalizedPath, {}));

  const endpoint = useMemo(() => {
    if (courseMatch?.params?.id) {
      return `/api/seo/course/${courseMatch.params.id}/`;
    }

    if (jobMatch?.params?.id) {
      return `/api/seo/job/${jobMatch.params.id}/`;
    }

    return `/api/seo/page/?route=${encodeURIComponent(normalizedPath || "/")}`;
  }, [courseMatch?.params?.id, jobMatch?.params?.id, normalizedPath]);

  useEffect(() => {
    let isMounted = true;

    const loadSeo = async () => {
      try {
        const res = await fetch(endpoint);
        const data = await res.json();
        if (!isMounted) return;

        setSeo(withFallback(normalizedPath, data || {}));
      } catch {
        if (!isMounted) return;
        setSeo(withFallback(normalizedPath, {}));
      }
    };

    loadSeo();

    return () => {
      isMounted = false;
    };
  }, [endpoint, normalizedPath]);

  const canonical =
    seo.canonical_url ||
    `${window.location.origin}${normalizedPath}`;
  const socialImage = seo.og_image
    ? new URL(seo.og_image, window.location.origin).href
    : `${window.location.origin}/whatsapp-preview.jpg`;

  return (
    <Helmet>
      <title>{seo.title || DEFAULT_SEO.title}</title>
      <meta
        name="description"
        content={seo.description || DEFAULT_SEO.description}
      />
      <meta name="keywords" content={seo.keywords || DEFAULT_SEO.keywords} />
      <meta name="robots" content={seo.robots || DEFAULT_SEO.robots} />

      <meta property="og:title" content={seo.og_title || seo.title} />
      <meta
        property="og:description"
        content={seo.og_description || seo.description}
      />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={socialImage} />
      <meta property="og:image:secure_url" content={socialImage} />
      <meta property="og:image:alt" content={seo.title || DEFAULT_SEO.title} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.og_title || seo.title} />
      <meta
        name="twitter:description"
        content={seo.og_description || seo.description}
      />
      <meta name="twitter:image" content={socialImage} />

      <link rel="canonical" href={canonical} />
    </Helmet>
  );
}
