import "./products.css";
import React, { useState, useMemo } from "react";
import logoImage from "../assets/logo.png";
import footerImage from "../assets/footer.png";
import api from "../services/api";

const customSoftwareServices = [
  {
    id: "nexston-easy-store",
    logo: "store",
    category: "eCommerce Platform",
    name: "Nexston Easy Store",
    premium: true,
    tagline: "A seamless online store experience with complete business control.",
    description:
      "Built with modern technologies and intuitive design, Nexston Easy Store provides a seamless shopping experience for customers while giving business owners full control over their online store. It is designed for startups, small businesses, and growing enterprises with high performance, security, and scalability.",
    highlights: [
      "User friendly interface",
      "Product management",
      "Secure payments",
      "Order and inventory management",
      "Customer accounts",
      "Advanced search and filters",
      "Inbuilt SEO and marketing tools",
      "Multiple vendors (optional)",
    ],
  },
  {
    id: "nexston-edustream-pro",
    logo: "graduation",
    category: "EdTech Platform",
    name: "Nexston Edustream Pro",
    premium: true,
    tagline: "End-to-end platform for course delivery, enrollment, and Automatic certification.",
    description:
      "Nexston Edustream Pro helps institutions and training providers launch and scale online learning. The platform supports course showcase pages, secure payments, online streaming, automated certificate generation, and certificate verification from one centralized system.",
    highlights: [
      "Course showcase pages",
      "Secure payment gateway integration",
      "Easy enrollment workflow",
      "Online streaming for lessons and materials",
      "Automatic certificate generation and delivery",
      "Certificate verification capability",
      "Student dashboard",
      "Admin and instructor management panel",
    ],
  },
  {
    id: "nexston-smartbill-pro",
    logo: "invoice",
    category: "Billing and Invoicing",
    name: "Nexston Smartbill Pro",
    tagline: "Fast, reliable billing, invoicing, and financial management in one place.",
    description:
      "Smartbill Pro simplifies invoicing, billing, and financial operations for businesses of all sizes. Create professional GST-compliant invoices, track payments, manage taxes, and keep accurate records from a single, easy-to-use system.",
    highlights: [
      "Instant GST-compliant invoice generation",
      "Payment tracking for paid, pending, and overdue",
      "Tax and GST management with reports",
      "Customer and vendor management",
      "Expense and ledger tracking",
      "Reports and analytics",
      "Multi-device access",
      "Secure and cloud-based data storage",
    ],
  },
  {
    id: "nexston-datascrape-pro",
    logo: "database",
    category: "Data Intelligence",
    name: "Nexston Datascrape Pro",
    tagline: "Automated, high-accuracy web data extraction and organization.",
    description:
      "Nexston Datascrape Pro automatically collects, extracts, and organizes structured and unstructured data from websites and digital sources. It helps teams gather insights, monitor trends, and make data-driven decisions with minimal manual effort.",
    highlights: [
      "Automated structured and unstructured extraction",
      "Customizable scraping rules",
      "Scheduled and bulk scraping",
      "Data cleaning and formatting",
      "Export to spreadsheets, databases, and analytics tools",
      "High-speed crawling with minimal duplication",
      "Secure data handling and controlled access",
      "CRM and BI integration support",
    ],
  },
];

const digitalMarketingServices = [
  {
    id: "dm-performance-marketing",
    logo: "megaphone",
    category: "Performance Marketing",
    name: "Paid Ads Management",
    tagline: "ROI-focused campaigns across Google, Meta, and LinkedIn.",
    description:
      "We build and optimize performance campaigns with clear funnel tracking, audience targeting, and continuous A/B testing to maximize qualified leads and conversions.",
    highlights: ["Search & Social Ads", "A/B Testing", "Conversion Tracking"],
  },
  {
    id: "dm-seo-growth",
    logo: "search",
    category: "Organic Growth",
    name: "SEO & Content Strategy",
    tagline: "Technical SEO and content systems for long-term visibility.",
    description:
      "Our SEO team improves rankings through technical optimization, keyword strategy, on-page improvements, and content planning aligned to your business goals.",
    highlights: ["Technical SEO", "Keyword Strategy", "Content Roadmaps"],
  },
  {
    id: "dm-social-brand",
    logo: "social",
    category: "Social Media",
    name: "Social Media Growth",
    tagline: "Audience-building campaigns and brand engagement programs.",
    description:
      "We create social media plans that strengthen brand positioning, grow engaged communities, and support product and service demand generation.",
    highlights: ["Channel Strategy", "Creative Campaigns", "Community Growth"],
  },
  {
    id: "dm-automation-crm",
    logo: "crm",
    category: "Marketing Automation",
    name: "CRM & Lead Nurturing",
    tagline: "Automated journeys that convert leads into repeat customers.",
    description:
      "We connect landing pages, CRMs, and email workflows to automate follow-ups, improve conversion rates, and provide complete lead lifecycle visibility.",
    highlights: ["Lead Scoring", "Email Journeys", "Pipeline Reporting"],
  },
];

const aiIntegrationServices = [
  {
    id: "nexston-edu-track-ai",
    logo: "student",
    category: "Education AI",
    name: "Nexston Edu Track AI",
    premium: true,
    tagline: "AI-powered student management for smarter academic monitoring and outcomes.",
    description:
      "Nexston Edu Track AI is a centralized student management platform that streamlines records, attendance, fees, exams, communication, and reporting while using AI to improve academic performance. The AI engine continuously evaluates attendance, tests, assignments, and learning patterns to identify strengths, gaps, and risk signals early. Institutions can deliver timely interventions, personalized guidance, and data-driven support for consistent student growth.",
    highlights: [
      "Student profiles, attendance, fees, and timetable management",
      "Parent and student portal with secure access",
      "Automated communication via SMS, email, and app alerts",
      "AI performance tracking with early-risk detection",
      "Personalized study recommendations and revision plans",
      "Academic, attendance, and financial analytics reports",
    ],
  },
  {
    id: "business-flow-ai",
    logo: "workflow",
    category: "Business Automation AI",
    name: "Business FlowAI",
    premium: true,
    tagline: "Intelligent workflow automation for faster operations and better decisions.",
    description:
      "Business FlowAI is an AI-driven automation platform that helps organizations reduce manual workload and improve operational efficiency across departments. It automates repetitive and multi-step workflows, allocates tasks intelligently, and supports data-backed decisions with predictive analytics. With configurable rules and integrations, businesses can modernize CRM, HR, billing, operations, and internal approvals from one platform.",
    highlights: [
      "AI workflow automation and smart task allocation",
      "Automated approvals, data entry, and validation",
      "CRM, HR, billing, and operations modules",
      "Predictive analytics for planning and optimization",
      "Custom automation rules and third-party integrations",
      "Real-time dashboards on secure cloud infrastructure",
    ],
  },
  {
    id: "exam-proctor-ai",
    logo: "proctor",
    category: "Exam Security AI",
    name: "Exam ProctorAI",
    tagline: "Secure remote exams with AI monitoring, live proctoring, and full audit trails.",
    description:
      "Exam ProctorAI enables institutions to conduct fair and reliable online assessments with advanced exam monitoring controls. The platform combines AI-based behavior detection, face authentication, browser lockdown, and recording-based evidence to prevent malpractice and impersonation. It supports live and automated proctoring at scale with real-time alerts, violation flags, and detailed logs for transparent review.",
    highlights: [
      "AI behavior monitoring for suspicious activity",
      "Live and automated proctoring modes",
      "Face recognition and candidate authentication",
      "Browser lockdown with website and app blocking",
      "Webcam, audio, and screen recording",
      "Real-time alerts, violation flags, and proctoring reports",
    ],
  },
  
  {
    id: "nexston-smartmenu-ai",
    logo: "restaurant",
    category: "Restaurant AI",
    name: "Nexston SmartMenuAI",
    tagline: "AI-powered staff e-menu system for faster service and higher restaurant revenue.",
    description:
      "Nexston SmartMenuAI is an intelligent restaurant management solution that improves order accuracy, kitchen coordination, and day-to-day service speed. The system uses AI for smart upsell suggestions, demand forecasting, and operational recommendations based on live trends. It helps teams reduce delays, manage stock risks proactively, and deliver a more personalized customer experience.",
    highlights: [
      "Smart add-on and combo suggestions during ordering",
      "Predictive stock depletion alerts and alternatives",
      "AI-based kitchen prioritization for faster turnaround",
      "Demand forecasting for peak hours and staffing",
      "Staff performance analytics and productivity insights",
      "Menu layout optimization for quicker order capture",
    ],
  },
  {
    id: "ai-chat-automation",
    logo: "bot",
    category: "Conversational AI",
    name: "AI Chatbot Integration",
    tagline: "Smart assistants for sales, support, and internal workflows.",
    description:
      "We integrate AI chat assistants into websites, CRMs, and service desks to automate repetitive conversations while maintaining brand tone and accuracy. Teams gain faster response times and 24/7 support coverage.",
    highlights: ["Omnichannel Bots", "Intent Routing", "Human Handoff Workflows"],
  },
  
  {
    id: "ai-copilot-workflows",
    logo: "copilot",
    category: "Workflow AI",
    name: "AI Copilot for Operations",
    tagline: "Embed AI copilots into existing tools and approval workflows.",
    description:
      "AI copilots assist employees by generating summaries, drafting responses, and recommending next actions from live business context. We integrate them securely with role-based controls and traceable outputs.",
    highlights: ["Role-Based AI Access", "Contextual Suggestions", "Secure LLM Integration"],
  },
];

function LogoIcon({ type }) {
  if (type === "store") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 9.5H20V20H4V9.5Z" strokeWidth="1.8" />
        <path d="M3.5 9.5L5.5 4H18.5L20.5 9.5" strokeWidth="1.8" />
        <path d="M9 20V14H15V20" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "graduation") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3.5 9L12 5L20.5 9L12 13L3.5 9Z" strokeWidth="1.8" />
        <path d="M7 11V14.5C7 16.2 9.2 17.5 12 17.5C14.8 17.5 17 16.2 17 14.5V11" strokeWidth="1.8" />
        <path d="M20.5 9V14" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "invoice") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 3.5H14L18.5 8V20.5H7V3.5Z" strokeWidth="1.8" />
        <path d="M14 3.5V8H18.5" strokeWidth="1.8" />
        <path d="M9 11H16" strokeWidth="1.8" />
        <path d="M9 14H16" strokeWidth="1.8" />
        <path d="M9 17H13.5" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "database") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="6.5" ry="2.8" strokeWidth="1.8" />
        <path d="M5.5 6V12C5.5 13.5 8.4 14.8 12 14.8C15.6 14.8 18.5 13.5 18.5 12V6" strokeWidth="1.8" />
        <path d="M5.5 12V18C5.5 19.5 8.4 20.8 12 20.8C15.6 20.8 18.5 19.5 18.5 18V12" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "megaphone") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4.5 13.5V10.5L15.5 6V18L4.5 13.5Z" strokeWidth="1.8" />
        <path d="M9 14.5L10.8 19.5" strokeWidth="1.8" />
        <path d="M17 9.5H20" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "search") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="11" cy="11" r="5.5" strokeWidth="1.8" />
        <path d="M15 15L19.5 19.5" strokeWidth="1.8" />
        <path d="M8.5 11H13.5" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "social") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="6.5" cy="7" r="2.2" strokeWidth="1.8" />
        <circle cx="17.5" cy="6.5" r="2.2" strokeWidth="1.8" />
        <circle cx="12" cy="17.5" r="2.2" strokeWidth="1.8" />
        <path d="M8.5 8.3L10.4 10.2M15.5 8.1L13.6 10.1M10.8 15.6L8 9.2M13.2 15.6L16 8.9" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "crm") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="8" cy="8.5" r="2.3" strokeWidth="1.8" />
        <circle cx="16.5" cy="7.5" r="2" strokeWidth="1.8" />
        <path d="M4.5 18C4.5 15.8 6.2 14 8.4 14H10.2C12.4 14 14.1 15.8 14.1 18" strokeWidth="1.8" />
        <path d="M14 14.8H19.5V18.2H14" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "student") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3.5 9L12 5L20.5 9L12 13L3.5 9Z" strokeWidth="1.8" />
        <circle cx="12" cy="16.2" r="2.2" strokeWidth="1.8" />
        <path d="M7.5 20C7.5 18.2 9.2 16.8 11.2 16.8H12.8C14.8 16.8 16.5 18.2 16.5 20" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "workflow") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="4.5" width="6" height="4" rx="1" strokeWidth="1.8" />
        <rect x="14.5" y="4.5" width="6" height="4" rx="1" strokeWidth="1.8" />
        <rect x="9" y="15.5" width="6" height="4" rx="1" strokeWidth="1.8" />
        <path d="M9.5 6.5H14.5M12 8.5V15.5" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "proctor") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="5.5" width="13.5" height="9.5" rx="1.7" strokeWidth="1.8" />
        <circle cx="10.2" cy="10.2" r="2.1" strokeWidth="1.8" />
        <path d="M18.3 15.8L21 18.5M21 15.8V18.5H18.3" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "restaurant") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 4.5V11.5M8 4.5V11.5M6 8H8" strokeWidth="1.8" />
        <path d="M7 11.5V19.5" strokeWidth="1.8" />
        <path d="M14.5 4.5C16.2 6.1 16.2 9.2 14.5 10.8V19.5" strokeWidth="1.8" />
        <path d="M14.5 10.8H17.5" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "bot") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="5" y="7" width="14" height="10.5" rx="3" strokeWidth="1.8" />
        <circle cx="9.5" cy="12" r="1" strokeWidth="1.8" />
        <circle cx="14.5" cy="12" r="1" strokeWidth="1.8" />
        <path d="M12 7V4.5M9.5 16H14.5" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "code") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M8 9L5 12L8 15" strokeWidth="1.8" />
        <path d="M16 9L19 12L16 15" strokeWidth="1.8" />
        <path d="M13.5 7L10.5 17" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "platform") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="4.5" width="17" height="5" rx="1.5" strokeWidth="1.8" />
        <rect x="3.5" y="14.5" width="7" height="5" rx="1.5" strokeWidth="1.8" />
        <rect x="13.5" y="14.5" width="7" height="5" rx="1.5" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "refresh") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M19 7V3M19 3H15M19 3L14.5 7.5" strokeWidth="1.8" />
        <path d="M5 17V21M5 21H9M5 21L9.5 16.5" strokeWidth="1.8" />
        <path d="M6.5 9.5A7 7 0 0118 8" strokeWidth="1.8" />
        <path d="M17.5 14.5A7 7 0 016 16" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "quality") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="11" cy="11" r="5.5" strokeWidth="1.8" />
        <path d="M15 15L19.5 19.5" strokeWidth="1.8" />
        <path d="M8.5 11L10.5 13L13.8 9.5" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "chat") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="4.5" width="17" height="12" rx="3" strokeWidth="1.8" />
        <path d="M8 20L11.5 16.5" strokeWidth="1.8" />
        <path d="M8 9.5H16" strokeWidth="1.8" />
        <path d="M8 12.5H13.5" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "document") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 3.5H14L18.5 8V20.5H7V3.5Z" strokeWidth="1.8" />
        <path d="M14 3.5V8H18.5" strokeWidth="1.8" />
        <path d="M9 12H16" strokeWidth="1.8" />
        <path d="M9 15H14" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "insights") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 19.5H20" strokeWidth="1.8" />
        <path d="M7 16V11.5" strokeWidth="1.8" />
        <path d="M12 16V8.5" strokeWidth="1.8" />
        <path d="M17 16V6" strokeWidth="1.8" />
        <path d="M7 9L12 6L17 3.5" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "cloud") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7.5 18.5H16.8A3.7 3.7 0 0017 11.1A5.2 5.2 0 007 7.6A4.4 4.4 0 003 12A4.5 4.5 0 007.5 16.5" strokeWidth="1.8" />
        <path d="M12 9.5V16.5" strokeWidth="1.8" />
        <path d="M9.6 12L12 9.5L14.4 12" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "qa") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="4.5" width="13.5" height="10" rx="1.7" strokeWidth="1.8" />
        <path d="M8.5 19.5H15.5" strokeWidth="1.8" />
        <path d="M10.5 14.5V19.5" strokeWidth="1.8" />
        <circle cx="18.2" cy="16.2" r="2.7" strokeWidth="1.8" />
        <path d="M20.2 18.2L22 20" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "support") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 12A7 7 0 0119 12" strokeWidth="1.8" />
        <rect x="3" y="12" width="4" height="6.5" rx="1.3" strokeWidth="1.8" />
        <rect x="17" y="12" width="4" height="6.5" rx="1.3" strokeWidth="1.8" />
        <path d="M7 18.5H11.5A2 2 0 0013.5 16.5V16" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "launch") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="14" r="5.5" strokeWidth="1.8" />
        <path d="M12 8.5L15 5.5" strokeWidth="1.8" />
        <path d="M15 5.5H18.5" strokeWidth="1.8" />
        <path d="M15 5.5V9" strokeWidth="1.8" />
        <path d="M9.6 16.2L11.2 17.8L14.6 14.4" strokeWidth="1.8" />
      </svg>
    );
  }
  if (type === "fullstack") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3.5L18.5 7.2V14.8L12 18.5L5.5 14.8V7.2L12 3.5Z" strokeWidth="1.8" />
        <path d="M12 8.2L15.1 10V13.8L12 15.6L8.9 13.8V10L12 8.2Z" strokeWidth="1.8" />
        <path d="M5.5 7.2L8.9 10M18.5 7.2L15.1 10M12 3.5V8.2" strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3.5L20 8V16L12 20.5L4 16V8L12 3.5Z" strokeWidth="1.8" />
      <path d="M8.5 12H15.5" strokeWidth="1.8" />
      <path d="M12 8.5V15.5" strokeWidth="1.8" />
    </svg>
  );
}

export default function Products() {
  const [activeProductId, setActiveProductId] = useState(null);
  const [isProductEnquiryOpen, setIsProductEnquiryOpen] = useState(false);
  const [productContactName, setProductContactName] = useState("");
  const [productContactPhone, setProductContactPhone] = useState("");
  const [productContactEmail, setProductContactEmail] = useState("");
  const [productCustomEnquiry, setProductCustomEnquiry] = useState("");
  const [activeEnquirySection, setActiveEnquirySection] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [customEnquiry, setCustomEnquiry] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [enquiryLoading, setEnquiryLoading] = useState(false);
  const [enquiryError, setEnquiryError] = useState("");
  const allSolutions = useMemo(
    () => [...digitalMarketingServices, ...customSoftwareServices, ...aiIntegrationServices],
    []
  );
  const sectionItems = useMemo(
    () => ({
      digital: {
        title: "Digital Marketing",
        items: digitalMarketingServices.map((item) => item.name),
      },
      custom: {
        title: "Custom Software Solutions",
        items: customSoftwareServices.map((item) => item.name),
      },
      ai: {
        title: "AI Integration",
        items: aiIntegrationServices.map((item) => item.name),
      },
    }),
    []
  );

  const activeProduct = useMemo(
    () => allSolutions.find((product) => product.id === activeProductId) || null,
    [activeProductId, allSolutions]
  );

  const resetProductEnquiryForm = () => {
    setProductContactName("");
    setProductContactPhone("");
    setProductContactEmail("");
    setProductCustomEnquiry("");
    setEnquiryError("");
  };
  const openProductModal = (productId) => {
    setActiveProductId(productId);
    setIsProductEnquiryOpen(false);
    resetProductEnquiryForm();
  };
  const closeProductModal = () => {
    setActiveProductId(null);
    setIsProductEnquiryOpen(false);
    resetProductEnquiryForm();
  };
  const openProductEnquiryForm = () => {
    setIsProductEnquiryOpen(true);
  };
  const submitProductEnquiry = async () => {
    if (!activeProduct) return;
    const fullName = productContactName.trim();
    const phone = productContactPhone.trim();

    if (!fullName || !phone) {
      setEnquiryError("Please enter your full name and phone number.");
      return;
    }

    setEnquiryLoading(true);
    setEnquiryError("");
    try {
      const { data } = await api.post("products/enquiry/", {
        enquiry_type: "product",
        product_id: activeProduct.id,
        product_name: activeProduct.name,
        selected_items: [activeProduct.name],
        full_name: fullName,
        phone,
        email: productContactEmail.trim().toLowerCase(),
        custom_message: productCustomEnquiry.trim(),
      });

      if (data?.whatsapp_url) {
        window.location.href = data.whatsapp_url;
      }
      closeProductModal();
    } catch (error) {
      setEnquiryError(
        error?.response?.data?.detail ||
          error?.response?.data?.message ||
          "Unable to submit enquiry right now. Please try again."
      );
    } finally {
      setEnquiryLoading(false);
    }
  };
  const openSectionEnquiry = (sectionKey) => {
    setActiveEnquirySection(sectionKey);
    setSelectedItems([]);
    setCustomEnquiry("");
    setContactName("");
    setContactPhone("");
    setContactEmail("");
    setEnquiryError("");
  };
  const toggleSelectedItem = (itemName) => {
    setSelectedItems((prev) =>
      prev.includes(itemName) ? prev.filter((item) => item !== itemName) : [...prev, itemName]
    );
  };
  const submitSectionEnquiry = async () => {
    if (!activeEnquirySection) return;
    const section = sectionItems[activeEnquirySection];
    const fullName = contactName.trim();
    const phone = contactPhone.trim();

    if (!fullName || !phone) {
      setEnquiryError("Please enter your full name and phone number.");
      return;
    }

    setEnquiryLoading(true);
    setEnquiryError("");
    try {
      const { data } = await api.post("products/enquiry/", {
        enquiry_type: "section",
        section_key: activeEnquirySection,
        section_title: section.title,
        selected_items: selectedItems,
        full_name: fullName,
        phone,
        email: contactEmail.trim().toLowerCase(),
        custom_message: customEnquiry.trim(),
      });

      if (data?.whatsapp_url) {
        window.location.href = data.whatsapp_url;
      }
      setActiveEnquirySection(null);
    } catch (error) {
      setEnquiryError(
        error?.response?.data?.detail ||
          error?.response?.data?.message ||
          "Unable to submit enquiry right now. Please try again."
      );
    } finally {
      setEnquiryLoading(false);
    }
  };

  const renderServiceSection = ({ id, sectionKey, title, question, answer, services }) => (
    <section className="section-shell content-section" id={id}>
      <div className={`section-intro${sectionKey === "ai" ? " ai-intro" : ""}`}>
        <h2>{title}</h2>
        <div className="qa-copy">
          <p className="qa-question">{question}</p>
          <p className="qa-answer">{answer}</p>
        </div>
        <button className="btn btn-solid heading-btn" onClick={() => openSectionEnquiry(sectionKey)}>
          Enquire Now
        </button>
      </div>
      <div className="section-content">
        <div className="saas-grid">
          {services.map((service) => (
            <article className={`saas-card${service.premium ? " premium-card" : ""}`} key={service.id}>
              {service.premium && <span className="premium-corner-tag">Premium</span>}
              <div className="card-top">
                <div className={`card-logo logo-${service.logo}`}>
                  <LogoIcon type={service.logo} />
                </div>
                <span>{service.category}</span>
              </div>
              <h3>{service.name}</h3>
              <p>{service.tagline}</p>
              <div className="card-actions">
                <button
                  onClick={() => openProductModal(service.id)}
                  className="btn btn-ghost"
                >
                  Know More
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <main className="products-page">
      <div className="page-container">
      <header className="page-hero">
        <div className="hero-content">
          <p className="hero-kicker">Nexston Product Suite</p>
          <h1 className="font-semibold">Products Built for Growth, Automation, and Intelligence</h1>
          <p className="hero-subtitle">
            Explore digital marketing services, custom software platforms, and AI integrations
            designed to accelerate operations and measurable outcomes.
          </p>
        </div>
        <div className="hero-media" aria-hidden="true">
          <img src={logoImage} alt="" />
        </div>
      </header>

      {renderServiceSection({
        id: "digital-marketing",
        sectionKey: "digital",
        title: "Digital Marketing",
        question: "What is Digital Marketing?",
        answer:
          "Digital marketing uses paid, organic, and automation channels to increase visibility, generate quality leads, and grow revenue consistently.",
        services: digitalMarketingServices,
      })}

      {renderServiceSection({
        id: "custom-software",
        sectionKey: "custom",
        title: "Custom Software Solutions",
        question: "What is Custom Software?",
        answer:
          "These Nexston products are purpose-built platforms for commerce, billing, data extraction, and digital learning with security, scalability, and operational simplicity.",
        services: customSoftwareServices,
      })}

      {renderServiceSection({
        id: "ai-integration",
        sectionKey: "ai",
        title: "AI Integration",
        question: "What is AI Integration?",
        answer:
          "AI integration embeds intelligence into your existing systems to enable automation, predictions, and smarter decisions across departments.",
        services: aiIntegrationServices,
      })}

      {activeProduct && (
        <div className="modal-overlay" onClick={closeProductModal}>
          <div className="product-modal" onClick={(event) => event.stopPropagation()}>
            <button
              className="close-modal"
              onClick={closeProductModal}
              aria-label="Close"
            >
              x
            </button>
            <p className="modal-category">{activeProduct.category}</p>
            <h3>{activeProduct.name}</h3>
            {!isProductEnquiryOpen ? (
              <>
                <p className="modal-description">{activeProduct.description}</p>
                <ul>
                  {activeProduct.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button
                  className="btn btn-solid modal-btn"
                  onClick={openProductEnquiryForm}
                >
                  Enquire Now
                </button>
              </>
            ) : (
              <>
                <p className="modal-description">
                  Fill in your details and our team will contact you about this product.
                </p>
                <div className="enquiry-fields product-enquiry-fields">
                  <input
                    className="enquiry-input"
                    type="text"
                    placeholder="Full name"
                    value={productContactName}
                    onChange={(event) => setProductContactName(event.target.value)}
                  />
                  <input
                    className="enquiry-input"
                    type="tel"
                    placeholder="Phone number"
                    value={productContactPhone}
                    onChange={(event) => setProductContactPhone(event.target.value)}
                  />
                  <input
                    className="enquiry-input"
                    type="email"
                    placeholder="Email address"
                    value={productContactEmail}
                    onChange={(event) => setProductContactEmail(event.target.value)}
                  />
                </div>
                <textarea
                  className="enquiry-textarea"
                  rows={5}
                  placeholder="Write your enquiry..."
                  value={productCustomEnquiry}
                  onChange={(event) => setProductCustomEnquiry(event.target.value)}
                />
                {enquiryError ? <p className="modal-feedback error">{enquiryError}</p> : null}
                <div className="modal-form-actions">
                  <button
                    className="btn btn-ghost"
                    onClick={() => setIsProductEnquiryOpen(false)}
                    disabled={enquiryLoading}
                  >
                    Back
                  </button>
                  <button className="btn btn-solid" onClick={submitProductEnquiry} disabled={enquiryLoading}>
                    {enquiryLoading ? "Submitting..." : "Submit Enquiry"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {activeEnquirySection && (
        <div className="modal-overlay" onClick={() => setActiveEnquirySection(null)}>
          <div className="product-modal enquiry-modal" onClick={(event) => event.stopPropagation()}>
            <button
              className="close-modal"
              onClick={() => setActiveEnquirySection(null)}
              aria-label="Close"
            >
              x
            </button>
            <p className="modal-category">{sectionItems[activeEnquirySection].title}</p>
            <h3>Section Enquiry</h3>
            <p className="modal-description">
              Select the items you are interested in and add any custom requirements.
            </p>
            <div className="enquiry-options">
              {sectionItems[activeEnquirySection].items.map((itemName) => (
                <label key={itemName} className="enquiry-option">
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(itemName)}
                    onChange={() => toggleSelectedItem(itemName)}
                  />
                  <span>{itemName}</span>
                </label>
              ))}
            </div>
            <div className="enquiry-fields">
              <input
                className="enquiry-input"
                type="text"
                placeholder="Full name"
                value={contactName}
                onChange={(event) => setContactName(event.target.value)}
              />
              <input
                className="enquiry-input"
                type="tel"
                placeholder="Phone number"
                value={contactPhone}
                onChange={(event) => setContactPhone(event.target.value)}
              />
              <input
                className="enquiry-input"
                type="email"
                placeholder="Email address"
                value={contactEmail}
                onChange={(event) => setContactEmail(event.target.value)}
              />
            </div>
            <textarea
              className="enquiry-textarea"
              rows={5}
              placeholder="Write your custom enquiry..."
              value={customEnquiry}
              onChange={(event) => setCustomEnquiry(event.target.value)}
            />
            {enquiryError ? <p className="modal-feedback error">{enquiryError}</p> : null}
            <button className="btn btn-solid modal-btn" onClick={submitSectionEnquiry} disabled={enquiryLoading}>
              {enquiryLoading ? "Submitting..." : "Enquire Now"}
            </button>
          </div>
        </div>
      )}
      </div>

      <footer className="site-footer">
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
            <div className="social-links">
              <a
                href="https://www.instagram.com/nexston.corps/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
              >
                IG
              </a>
              <a
                href="https://www.facebook.com/nexston.corps/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
              >
                FB
              </a>
              <a
                href="https://x.com/Nexston_corps"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                title="X"
              >
                X
              </a>
              <a
                href="https://www.linkedin.com/company/nexston-corporations-pvt-ltd/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                IN
              </a>
            </div>

            <p>
              All certificates issued by Nexston can be verified through our
              official certificate verification portal.
            </p>
            <a href="/verify-certificate" className="verify-btn">
              Verify Certificate
            </a>
          </div>
        </div>
        <div className="site-footer-bottom page-container">
          © 2026 Nexston Corporations Pvt Ltd. All rights reserved.
        </div>
      </footer>
    </main>
  );
  
}
