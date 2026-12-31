/** The 12 solution categories, in display order. `size` is the number of solutions in each. */
export const categories = [
  {
    id: "ai-automation",
    name: "AI & Automation",
    size: 8,
    icon: "brain",
    summary:
      "Chatbots, AI agents, voice assistants and automated workflows that take routine work off your team.",
  },
  {
    id: "software-development",
    name: "Software Development",
    size: 8,
    icon: "code",
    summary: "Software engineered around the way a business actually works.",
  },
  {
    id: "web-app-development",
    name: "Web & App Development",
    size: 8,
    icon: "globe",
    summary: "Websites, web applications and mobile apps for customers and teams.",
  },
  {
    id: "gaming-interactive",
    name: "Gaming & Interactive Technology",
    size: 8,
    icon: "gamepad",
    summary: "Games and interactive digital experiences.",
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing & Growth",
    size: 8,
    icon: "trending",
    summary: "Marketing that helps a business get found and grow online.",
  },
  {
    id: "education-training",
    name: "Education & Professional Training",
    size: 8,
    icon: "education",
    summary: "Practical technology education for learners and professionals.",
  },
  {
    id: "products-platforms",
    name: "Proprietary Products & AI Platforms",
    size: 8,
    icon: "boxes",
    summary: "Tekzbyte's own products and AI platforms.",
  },
  {
    id: "it-cloud",
    name: "IT & Cloud Infrastructure",
    size: 8,
    icon: "cloud",
    summary: "The IT and cloud foundations that digital work runs on.",
  },
  {
    id: "creative-design",
    name: "Creative & Digital Design",
    size: 8,
    icon: "palette",
    summary: "Logos, identities, interfaces and campaign visuals that look like one brand.",
  },
  {
    id: "business-consulting",
    name: "Business Consulting & Transformation",
    size: 8,
    icon: "briefcase",
    summary: "Guidance on using technology to change how a business operates.",
  },
  {
    id: "wellness-lifestyle",
    name: "Wellness & Lifestyle Technology",
    size: 6,
    icon: "wellness",
    summary: "Technology for wellness and everyday living.",
  },
  {
    id: "research-innovation",
    name: "Research & Innovation",
    size: 7,
    icon: "flask",
    summary: "Exploring new ideas and technologies before they become products.",
  },
] as const;

export type Category = (typeof categories)[number];
export type CategoryId = Category["id"];
