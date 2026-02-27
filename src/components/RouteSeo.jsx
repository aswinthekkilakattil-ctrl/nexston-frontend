import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation, useMatch } from "react-router-dom";

const DEFAULT_SEO = {
  title: "Nexston",
  description: "Nexston digital engineering and internship programs.",
  keywords: "nexston, internship, technology",
  og_title: "Nexston",
  og_description: "Nexston digital engineering and internship programs.",
  og_image: "/whatsapp-preview.jpg",
  canonical_url: "",
  robots: "index,follow",
};

const STATIC_ROUTE_FALLBACK = {
  "/": {
    title: "Nexston Corporations | Digital Engineering & IT Solutions",
    description: "Build real-world skills with Nexston programs and services.",
  },
  "/internship": {
    title: "Internship Programs | Nexston",
    description: "Explore industry-level internship programs and career tracks.",
  },
  "/aboutus": {
    title: "About Us | Nexston",
    description: "Learn about Nexston, our mission, and our team.",
  },
  "/contact": {
    title: "Contact | Nexston",
    description: "Get in touch with Nexston support and admissions.",
  },
  "/jobs": {
    title: "Jobs | Nexston",
    description: "Explore current opportunities and openings at Nexston.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Nexston",
    description: "Read Nexston privacy policy.",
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
