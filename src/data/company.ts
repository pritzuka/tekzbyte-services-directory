/**
 * Company and founder details used across the site and in structured data.
 * Leave a value as "" when it has not been supplied: the site then hides it.
 */
export const company = {
  name: "Tekzbyte",
  tagline: "Where luxury meets its logic in its purest form.",
  slogan: "One vision. Many possibilities. One ecosystem.",
  description:
    "Tekzbyte is a technology company offering services and solutions across AI and automation, software, web and apps, gaming, digital marketing, education, digital design and more.",
  foundingDate: "2026-03",
  foundingLabel: "March 2026",
  solutionsHighlight: "90+",

  // Non-breaking space keeps the number on one line.
  phoneDisplay: "+91\u00a09447153907",
  phoneE164: "+919447153907",
  whatsappNumber: "919447153907",
  /** No email address has been supplied yet. Add it here to show email links. */
  email: "",
} as const;

export const founder = {
  name: "Irfan N",
  role: "Founder & CEO of Tekzbyte",
  headline:
    "Founder & CEO of Tekzbyte | Software Engineer | AI Developer | Technology Entrepreneur | Educator",
  bio: "Irfan N is an Indian technology entrepreneur, software engineer, AI developer and educator, and the Founder & CEO of Tekzbyte (founded in March 2026). He has been teaching programming and freelancing since 2020, with a focus on practical technology education and real-world development.",
  expertise: [
    "Software Engineering & Development",
    "AI Chatbot & AI Agent Development",
    "Artificial Intelligence & Automation",
    "Web, App & Game Development",
    "Digital Marketing & Business Growth",
    "SEO, GEO & AEO",
    "Programming & Freelancing Education",
    "Digital Business Consulting",
    "Technology Innovation",
  ],
  achievements: [
    "10,000+ students trained online and offline.",
    "500+ AI chatbots developed.",
    "Google Certified.",
    "World Record Holder.",
    "Member of OpenAI X Academy.",
    "NVIDIA Developer Program.",
    "Google Developers Program.",
  ],
  vision:
    "Building innovative technology solutions, empowering people through education, and developing an interconnected ecosystem of digital brands, products and services through Tekzbyte.",
  website: "https://irfann-eight.vercel.app/",
  instagramHandle: "@mynameisirfan93",
  instagramUrl: "https://www.instagram.com/mynameisirfan93/",
} as const;
