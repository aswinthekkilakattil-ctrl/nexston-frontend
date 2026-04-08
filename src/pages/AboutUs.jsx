import "./Home.css";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import footerImage from "../assets/footer.png";
import keralaStartupMissionLogo from "../herologos/kerala startup mission.png";
import startupIndiaLogo from "../herologos/startup india .png";
import { FiCheckCircle } from "react-icons/fi";

const expertise = [
  {
    title: "AI Development in India",
    desc: "We design and develop AI-powered platforms that enhance automation, decision-making, and user experience. Our solutions focus on practical implementation of AI across education, business, and digital ecosystems."
  },
  {
    title: "Custom Software Development",
    desc: "Nexston provides custom software development services in India, building scalable and secure applications tailored to business needs. From internal tools to full-scale SaaS platforms, our systems are built for performance and growth."
  },
  {
    title: "Web Development Services",
    desc: "We are a modern web development company in India, delivering fast, responsive, and SEO-optimized websites and web applications. Our focus is on clean design, usability, and conversion-driven performance."
  },
  {
    title: "Startup & SaaS Product Development",
    desc: "We specialize in transforming ideas into real products through end-to-end product development, including MVP creation, scaling, and optimization."
  }
];

const products = [
  {
    title: "MockApp",
    desc: "India’s first hybrid AI-powered mock test platform for students and institutions."
  },
  {
    title: "Kerala Deco",
    desc: "Construction and architectural firm delivering residential and commercial projects."
  },
  {
    title: "adSquirrel",
    desc: "Digital marketing and growth agency focused on performance and brand visibility."
  },
  {
    title: "KBasket",
    desc: "Hyperlocal commerce platform connecting users with nearby sellers.",
    badge: "Launching Soon"
  }
];

const whyNexston = [
  "Strong focus on AI development and SaaS innovation in India",
  "Expertise in custom software and web application development",
  "Product-first approach with emphasis on usability and execution",
  "Multi-domain experience across EdTech, construction, marketing, and commerce",
  "Built with a mindset aligned to India’s startup ecosystem and digital growth"
];

const approach = [
  "Identify real problems",
  "Build scalable and efficient solutions",
  "Integrate AI where it adds real value",
  "Continuously improve through feedback and analytics"
];

export default function AboutUs() {
  const seoTitle = "Nexston | AI Development, Web Development & Custom Software Company in India";
  const seoDesc = "Nexston is an India-based company specializing in AI development, custom software, and web development services. Building scalable SaaS products and digital solutions.";
  const seoKeywords = "AI development company in India, custom software development India, web development company India, SaaS product development India, AI startups in India, startup ecosystem India, EdTech AI platform India, digital solutions company India, software development company India, AI-powered platforms India";

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: seoTitle,
    description: seoDesc,
    url: `${window.location.origin}/about`,
    mainEntity: {
      "@type": "Organization",
      name: "Nexston Corporations Pvt Ltd",
      url: window.location.origin,
      description: seoDesc,
    },
  };

  return (
    <div className="startup-page min-h-screen bg-white text-slate-900" style={{ fontFamily: '"Plus Jakarta Sans", "Segoe UI", sans-serif' }}>
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDesc} />
        <meta name="keywords" content={seoKeywords} />
        <link rel="canonical" href={`${window.location.origin}/about`} />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${window.location.origin}/about`} />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDesc} />
        <meta property="og:site_name" content="Nexston Corporations Pvt Ltd" />
        <meta property="og:image" content={`${window.location.origin}/whatsapp-preview.jpg`} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={`${window.location.origin}/about`} />
        <meta name="twitter:title" content={seoTitle} />
        <meta name="twitter:description" content={seoDesc} />
        <meta name="twitter:image" content={`${window.location.origin}/whatsapp-preview.jpg`} />

        {/* Additional SEO Elements */}
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Nexston Corporations Pvt Ltd" />

        <script type="application/ld+json">{JSON.stringify(aboutSchema)}</script>
      </Helmet>

      {/* HERO SECTION */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at top left, rgba(104, 30, 171, 0.12), transparent 28%), radial-gradient(circle at top right, rgba(5, 181, 176, 0.12), transparent 26%), linear-gradient(180deg, #f8fbff 0%, #ffffff 78%)",
        }}
      >
        <div className="page-container py-20 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <p className="mb-4 text-sm font-extrabold uppercase tracking-[0.22em] text-[#681EAB]">
              Welcome To
            </p>
            <h1 className="text-4xl font-black tracking-tight text-slate-900 md:text-6xl">
              About Nexston
            </h1>
            <p className="mt-8 text-lg leading-8 text-slate-600 md:text-xl text-left">
              <strong>Nexston is an India-based technology company</strong> focused on AI-powered solutions, 
              custom software development, and modern web development services. We build scalable digital products, 
              SaaS platforms, and business solutions designed to solve real-world problems with efficiency and precision.
            </p>

            <div className="mt-10 p-6 rounded-2xl bg-white/80 border border-slate-200 shadow-sm text-left relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#681EAB]"></div>
              <p className="text-base text-slate-700 leading-7">
                As a growing startup, Nexston aligns with national innovation initiatives such as 
                <strong> Startup India</strong> and <strong>Kerala Startup Mission</strong>, reflecting our commitment to 
                building impactful, technology-driven solutions in India.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-8">
                <img src={startupIndiaLogo} alt="Startup India" className="h-12 w-auto object-contain" />
                <img src={keralaStartupMissionLogo} alt="Kerala Startup Mission" className="h-[3.5rem] w-auto object-contain" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERTISE SECTION */}
      <section className="py-16 bg-white">
        <div className="page-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">Our Expertise</h2>
            <div className="w-16 h-1 bg-[#681EAB] mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {expertise.map((item, index) => (
              <div key={index} className="p-8 rounded-[24px] border border-slate-200 bg-white shadow-[0_4px_20px_rgba(15,23,42,0.04)] hover:shadow-[0_10px_30px_rgba(104,30,171,0.08)] transition-all">
                <h3 className="text-xl font-extrabold text-[#681EAB] mb-4">{item.title}</h3>
                <p className="text-slate-600 leading-7">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="py-20 bg-slate-50">
        <div className="page-container">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl mb-4">Our Products & Ventures</h2>
            <p className="text-lg text-slate-600">
              Nexston operates a growing ecosystem of products across multiple domains:
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {products.map((p, i) => (
              <div key={i} className="flex flex-col p-6 rounded-[24px] bg-white border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-bold text-slate-900">{p.title}</h4>
                  {p.badge && (
                    <span className="text-xs font-bold px-2 py-1 bg-amber-100 text-amber-700 rounded-lg whitespace-nowrap">
                      {p.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed flex-grow">{p.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 p-4 rounded-xl bg-indigo-50/50 border border-indigo-100 text-[#681EAB] font-semibold text-center">
            Each product is built with a focus on scalability, usability, and real-world impact.
          </div>
        </div>
      </section>

      {/* WHY NEXSTON */}
      <section className="py-20 bg-white">
        <div className="page-container lg:flex gap-16 items-start">
          <div className="lg:w-1/3 mb-10 lg:mb-0">
            <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl mb-4">Why Nexston</h2>
            <p className="text-slate-500 leading-relaxed">
              We bring technical excellence, domain expertise, and a startup mindset to everything we build.
            </p>
          </div>
          <div className="lg:w-2/3">
            <ul className="space-y-4">
              {whyNexston.map((reason, idx) => (
                <li key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <FiCheckCircle className="text-[#681EAB] text-xl shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* VISION & APPROACH */}
      <section className="py-20 text-white" style={{ background: "linear-gradient(145deg, #2A0944 0%, #54168A 52%, #681EAB 100%)" }}>
        <div className="page-container grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-purple-300 font-bold tracking-wider text-sm mb-3 uppercase">Our Vision</p>
            <h3 className="text-2xl md:text-3xl font-black mb-6 leading-tight">
              To become a leading AI and software development company in India,
            </h3>
            <p className="text-lg text-purple-100 leading-relaxed opacity-90">
              building a connected ecosystem of products that simplify processes and create meaningful value.
            </p>
          </div>
          <div>
            <p className="text-purple-300 font-bold tracking-wider text-sm mb-3 uppercase">Our Approach</p>
            <p className="text-lg text-purple-100 mb-6">We follow a structured and execution-driven methodology:</p>
            <ul className="space-y-4">
              {approach.map((step, idx) => (
                <li key={idx} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold shrink-0">
                    {idx + 1}
                  </div>
                  <span className="text-white font-medium text-lg">{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* LOOKING AHEAD */}
      <section className="py-24 bg-white">
        <div className="page-container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl mb-6">Looking Ahead</h2>
            <p className="text-lg leading-8 text-slate-600">
              Nexston is focused on expanding its presence in AI development, SaaS platforms, and custom software solutions across India. 
              Our goal is to create technology that is accessible, scalable, and impactful for businesses, institutions, and individuals.
            </p>
          </div>
        </div>
      </section>

      <footer className="site-footer home-site-footer">
        <div className="site-footer-inner page-container">
          <div className="footer-col">
            <h3>Nexston Corporations Pvt Ltd</h3>
            <p>
              Nexston Corporations Pvt Ltd delivers enterprise software
              solutions, digital engineering services, and industry-aligned
              skilling programs focused on practical, real-world learning.
            </p>
            <img className="footer-art" src={footerImage} alt="" aria-hidden="true" />
          </div>

          <div className="footer-col">
            <h3>Corporate Office</h3>
            <p>
              No. 4/461, 2nd Floor, Suite #697,
              <br />
              Valamkottil Towers, Judgemukku,
              <br />
              Kakkanad, Kochi - 682021
            </p>
            <p>
              Email: support@nexston.in
              <br />
              Phone: +91 8301981869
            </p>
          </div>

          <div className="footer-col">
            <h3>Connect With Us</h3>
            <div className="social-links flex gap-4 text-xl">
              <a
                href="https://www.instagram.com/nexston.corps/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-pink-500 transition"
              >
                 <FaInstagram />
              </a>
              <a
                href="https://www.facebook.com/nexston.corps/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-blue-600 transition"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://x.com/Nexston_corps"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="hover:text-black transition"
              >
                <FaXTwitter />
              </a>
              <a
                href="https://www.linkedin.com/company/nexston-corporations-pvt-ltd/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-blue-700 transition"
              >
                <FaLinkedinIn />
              </a>
            </div>

            <p>
              All certificates issued by Nexston can be verified through our
              official certificate verification portal.
            </p>
            <Link to="/verify-certificate">
              <button type="button" className="verify-btn">
                Verify Certificate
              </button>
            </Link>
          </div>
        </div>
        <div className="site-footer-bottom page-container">
          © 2026 Nexston Corporations Pvt Ltd. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
