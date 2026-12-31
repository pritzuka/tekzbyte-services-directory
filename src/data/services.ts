/**
 * THE SERVICE INVENTORY — the single place to edit services.
 *
 * 93 slots across 12 categories. A slot that says MISSING has no name yet: the site shows it
 * as "To be announced". Never fill a slot with a guessed service.
 *
 * To fill a slot, replace one MISSING with at least a name and a summary:
 *
 *   { name: "Service name", summary: "One sentence about it." },
 *
 * Everything else (overview, offers, features, useCases, audience, faqs, keywords, related,
 * icon) is optional; the service page shows whichever sections you provide.
 * The page address, search, sitemap and structured data update automatically.
 */
import { categories, type Category, type CategoryId } from "./categories";

export type Faq = { question: string; answer: string };

export type Service = {
  name: string;
  summary: string;
  icon?: string;
  keywords?: string[];
  overview?: string;
  offers?: string[];
  features?: string[];
  useCases?: string[];
  audience?: string[];
  faqs?: Faq[];
  /** Names of related services. Defaults to others in the same category. */
  related?: string[];
};

const MISSING = null;
type Slot = Service | typeof MISSING;

/** Names supplied by the owner; no additional capabilities are assumed. */
const supplied = (names: string[]): Slot[] =>
  names.map((name) => ({
    name,
    summary:
      name === "Tekzbyte Gateway"
        ? "Tekzbyte connects you to a third party gateway using tekzbytes service "
        : `Explore ${name} with Tekzbyte.`,
  }));

const inventory: Record<CategoryId, Slot[]> = {
  "ai-automation": [
    {
      name: "AI Chatbot Development",
      icon: "bot",
      summary:
        "Chatbots that answer questions, collect enquiries and guide visitors on your website or messaging channels.",
      keywords: ["chatbot", "chat bot", "website assistant", "customer support", "lead capture"],
      overview:
        "AI chatbot development is the design and building of software that holds a text conversation with your customers or staff. A good chatbot is grounded in your own information, knows what it should not answer, and hands over to a person when a question needs one.",
      offers: [
        "Conversation design around the questions people actually ask",
        "A chatbot grounded in your business information",
        "Hand-over to a human for questions it should not handle",
        "Placement on the channels your customers use",
      ],
      features: [
        "Natural-language understanding",
        "Enquiry and lead collection",
        "Clear fallback answers",
        "Conversation review to improve replies",
      ],
      useCases: [
        "Answering frequent customer questions",
        "Qualifying enquiries before a call",
        "Guiding students through course information",
        "Internal help desks for staff",
      ],
      audience: [
        "Businesses with repeat enquiries",
        "Education providers",
        "Online stores and service firms",
      ],
      faqs: [
        {
          question: "What is an AI chatbot?",
          answer:
            "An AI chatbot is software that understands typed questions and replies in natural language, using the information it has been given.",
        },
        {
          question: "How is a chatbot different from an AI agent?",
          answer:
            "A chatbot mainly answers and collects information in conversation. An AI agent can also carry out multi-step tasks, such as looking something up and then updating a record.",
        },
        {
          question: "What do I need to get started?",
          answer:
            "A list of common questions, the information the chatbot should answer from, and the place you want it to appear.",
        },
      ],
      related: ["Custom AI Agents", "Intelligent Virtual Assistants", "AI Voice Assistants"],
    },
    {
      name: "Custom AI Agents",
      icon: "agent",
      summary: "AI agents that plan and carry out multi-step tasks using your tools and data.",
      keywords: ["ai agent", "autonomous agent", "agentic", "task automation"],
      overview:
        "A custom AI agent is software that is given a goal and works through the steps needed to reach it, using the tools and data you allow. Limits and approval points are designed in, so people stay in control of actions that matter.",
      offers: [
        "Definition of the agent's job and boundaries",
        "Connections to the tools and data the job needs",
        "Approval steps for sensitive actions",
        "Testing against real examples of the task",
      ],
      features: [
        "Multi-step task execution",
        "Tool and data access you control",
        "Human approval points",
        "Activity logs for review",
      ],
      useCases: [
        "Researching and summarising information",
        "Triaging incoming requests",
        "Preparing drafts and reports",
        "Keeping records up to date",
      ],
      audience: ["Operations teams", "Founders with repetitive admin", "Support and sales teams"],
      faqs: [
        {
          question: "What is an AI agent?",
          answer:
            "An AI agent is a program that uses an AI model to decide which steps to take towards a goal, and then takes them with the tools it has been given.",
        },
        {
          question: "Can an agent act without my approval?",
          answer:
            "Only where you allow it. Approval steps can be required before an agent sends, changes or deletes anything.",
        },
      ],
      related: ["AI Workflow Automation", "AI Chatbot Development", "AI API Integration"],
    },
    {
      name: "AI Voice Assistants",
      icon: "voice",
      summary: "Voice assistants that listen, understand spoken requests and reply aloud.",
      keywords: ["voice bot", "speech", "voice agent", "call assistant"],
      overview:
        "An AI voice assistant lets people speak instead of type. It turns speech into text, works out what was asked, and answers in a spoken voice, with a route to a person when needed.",
      offers: [
        "Voice conversation design",
        "Speech recognition and spoken replies",
        "Answers grounded in your information",
        "Escalation to a person",
      ],
      features: [
        "Hands-free interaction",
        "Request routing",
        "Conversation summaries",
        "Configurable voice and tone",
      ],
      useCases: [
        "Handling routine phone enquiries",
        "Booking and reminder conversations",
        "Accessible, hands-free product interfaces",
      ],
      audience: [
        "Businesses that take many calls",
        "Product teams adding voice",
        "Service providers",
      ],
      faqs: [
        {
          question: "What is an AI voice assistant?",
          answer:
            "It is software that understands spoken language and responds with speech, to answer questions or complete simple tasks.",
        },
        {
          question: "Where can a voice assistant be used?",
          answer:
            "Typical places are phone lines, websites, mobile apps and devices. The right one depends on where your customers already are.",
        },
      ],
      related: ["AI Chatbot Development", "Intelligent Virtual Assistants"],
    },
    {
      name: "Business Process Automation",
      icon: "process",
      summary: "Turning repetitive business procedures into reliable automated steps.",
      keywords: ["bpa", "automate", "operations", "data entry"],
      overview:
        "Business process automation takes a procedure that people repeat by hand, such as moving data between systems or sending follow-ups, and has software carry it out consistently. It starts by understanding the current process, not by automating it blindly.",
      offers: [
        "Mapping of the current process",
        "Identification of steps worth automating",
        "Automation of hand-offs, records and notifications",
        "Checks and alerts for exceptions",
      ],
      features: [
        "Rule-based steps",
        "System-to-system data transfer",
        "Exception handling",
        "Visibility into what ran",
      ],
      useCases: [
        "Enquiry follow-up",
        "Invoice and document handling",
        "Employee or student onboarding",
        "Regular reporting",
      ],
      audience: [
        "Growing businesses",
        "Administrative teams",
        "Anyone re-typing the same data twice",
      ],
      faqs: [
        {
          question: "Which processes should be automated first?",
          answer:
            "Start with tasks that are frequent, follow clear rules and cost time or cause errors when done by hand.",
        },
        {
          question: "Does automation always need AI?",
          answer:
            "No. Many processes only need clear rules. AI helps when the input is unstructured, such as free-text messages or documents.",
        },
      ],
      related: ["AI Workflow Automation", "Custom AI Tools"],
    },
    {
      name: "AI Workflow Automation",
      icon: "workflow",
      summary: "Connected workflows where AI reads, sorts and drafts between your apps.",
      keywords: ["workflow", "integration", "no-code automation", "pipeline"],
      overview:
        "AI workflow automation links the apps you already use and adds AI at the steps that need judgement, such as classifying a message, extracting details from a document or drafting a reply for review.",
      offers: [
        "Workflow design from trigger to result",
        "AI steps for classifying, extracting and drafting",
        "Connections between your existing apps",
        "Review steps where accuracy matters",
      ],
      features: ["Event-based triggers", "AI decision steps", "Retries and alerts", "Run history"],
      useCases: [
        "Sorting incoming email and enquiries",
        "Extracting data from forms and documents",
        "Content drafting and approval",
      ],
      audience: ["Marketing and sales teams", "Operations teams", "Small businesses"],
      faqs: [
        {
          question: "How is this different from business process automation?",
          answer:
            "Business process automation covers a whole procedure and often follows fixed rules. AI workflow automation focuses on connected steps where AI interprets text or documents along the way.",
        },
        {
          question: "Can I keep my current apps?",
          answer:
            "Often yes, when the app offers an API or an integration. That is checked before any work is proposed.",
        },
      ],
      related: ["Business Process Automation", "AI API Integration", "Custom AI Agents"],
    },
    {
      name: "Custom AI Tools",
      icon: "tool",
      summary: "Purpose-built AI tools for one job your team does often.",
      keywords: ["ai tool", "internal tool", "generator", "assistant app"],
      overview:
        "A custom AI tool is a focused application that does one job well using AI, such as producing a first draft, analysing a set of documents or answering from internal knowledge, with an interface your team can use without training in AI.",
      offers: [
        "Scoping around a single clear job",
        "A simple interface for your team",
        "Prompts and rules tuned to your material",
        "Iteration based on real use",
      ],
      features: [
        "Task-specific interface",
        "Consistent output format",
        "Uses your reference material",
        "Room to extend later",
      ],
      useCases: [
        "Proposal and content drafting",
        "Document analysis",
        "Knowledge search for staff",
      ],
      audience: ["Teams with specialist tasks", "Agencies", "Educators"],
      faqs: [
        {
          question: "Why build a custom AI tool instead of using a general assistant?",
          answer:
            "A custom tool puts your rules, material and output format in place every time, so results are more consistent and staff don't need to write prompts.",
        },
      ],
      related: ["AI API Integration", "Custom AI Agents"],
    },
    {
      name: "AI API Integration",
      icon: "api",
      summary: "Adding AI model capabilities to the software you already run.",
      keywords: ["api", "llm integration", "model integration", "add ai to app"],
      overview:
        "AI API integration connects your website, app or internal system to an AI model through its programming interface, so features such as summarising, search, classification or generation work inside your own product.",
      offers: [
        "Choice of a model that suits the task and budget",
        "Secure handling of API keys",
        "Error handling and usage limits",
        "Integration into your existing interface",
      ],
      features: [
        "Text, image or speech capabilities",
        "Structured responses",
        "Cost awareness",
        "Replaceable model provider",
      ],
      useCases: [
        "Smart search in an app",
        "Automatic summaries",
        "Content suggestions",
        "Message classification",
      ],
      audience: ["Software product teams", "Startups", "Businesses with existing systems"],
      faqs: [
        {
          question: "Do I need to rebuild my software to add AI?",
          answer:
            "Usually not. Many features can be added alongside what you have, by calling an AI service from your existing system.",
        },
        {
          question: "Are there ongoing costs?",
          answer:
            "AI providers generally charge for usage. That cost is separate from development and should be estimated before building.",
        },
      ],
      related: ["Custom AI Tools", "AI Workflow Automation"],
    },
    {
      name: "Intelligent Virtual Assistants",
      icon: "assistant",
      summary: "Assistants that help customers or staff find answers and complete everyday tasks.",
      keywords: ["virtual assistant", "digital assistant", "helpdesk"],
      overview:
        "An intelligent virtual assistant combines conversation with action. It answers questions, keeps context and helps someone finish a task, such as finding a document, checking a status or raising a request.",
      offers: [
        "Definition of the tasks the assistant supports",
        "Connection to the relevant information sources",
        "Text or voice interaction",
        "Clear limits and escalation",
      ],
      features: ["Context-aware replies", "Task assistance", "Knowledge lookup", "Human hand-off"],
      useCases: [
        "Staff self-service",
        "Customer account help",
        "Learner support in training programmes",
      ],
      audience: ["Organisations with large information bases", "Support teams", "Institutions"],
      faqs: [
        {
          question: "What is the difference between a virtual assistant and a chatbot?",
          answer:
            "A chatbot usually focuses on answering questions in chat. A virtual assistant is broader and also helps complete tasks across one or more systems.",
        },
      ],
      related: ["AI Chatbot Development", "AI Voice Assistants", "Custom AI Agents"],
    },
  ],

  "software-development": supplied([
    "Custom Software Development",
    "SaaS Development",
    "CRM Development",
    "ERP Development",
    "Business Management Systems",
    "Database Development",
    "API Development",
    "Enterprise Software Solutions",
  ]),
  "web-app-development": supplied([
    "Website Development",
    "E-Commerce Development",
    "Web Application Development",
    "Android App Development",
    "iOS App Development",
    "Website-to-App Conversion",
    "Custom Web Portals",
    "UI/UX Development",
  ]),
  "gaming-interactive": supplied([
    "2D Game Development",
    "3D Game Development",
    "Mobile Game Development",
    "Web Game Development",
    "Interactive Experiences",
    "Educational Games",
    "Game UI/UX",
    "AI-Powered Gaming",
  ]),
  "digital-marketing": supplied([
    "Search Engine Optimization (SEO)",
    "Generative Engine Optimization (GEO)",
    "Social Media Marketing",
    "Google & Meta Advertising",
    "Lead Generation",
    "Content Marketing",
    "Brand Development",
    "Marketing Automation",
  ]),
  "education-training": supplied([
    "Programming Training",
    "Artificial Intelligence Training",
    "Prompt Engineering",
    "Web Development Training",
    "App Development Training",
    "Freelancing Training",
    "Digital Marketing Training",
    "Professional Workshops",
  ]),
  "products-platforms": supplied([
    "AL Optimus Pro",
    "AI Business Brain",
    "Tekzbyte Gateway",
    "Proprietary AI Tools",
    "Custom SaaS Platforms",
    "Business Automation Platforms",
    "Productivity Applications",
    "Digital Utility Tools",
  ]),
  "it-cloud": supplied([
    "Cloud Computing",
    "Website Hosting",
    "Cloud Deployment",
    "Server Management",
    "Database Management",
    "API Integration",
    "System Maintenance",
    "Technical Support",
  ]),

  "creative-design": [
    {
      name: "Logo Design",
      icon: "logo",
      summary: "A distinctive mark that stays recognisable at every size.",
      keywords: ["logo", "brand mark", "wordmark"],
      overview:
        "Logo design creates the symbol or wordmark people use to recognise a business. A strong logo is simple, legible when small, and works in one colour as well as in full colour.",
      offers: [
        "Discovery of the brand's character",
        "Concept directions",
        "Refinement of the chosen concept",
        "Files for screen and print",
      ],
      features: [
        "Scalable artwork",
        "Light and dark versions",
        "Single-colour version",
        "Colour references",
      ],
      useCases: ["New business launches", "Rebranding", "Product and event marks"],
      audience: ["Startups", "Established businesses", "Creators and institutions"],
      faqs: [
        {
          question: "What should I share before a logo project?",
          answer:
            "Your business name, what you do, who your customers are, and any styles you like or want to avoid.",
        },
        {
          question: "Is a logo the same as a brand identity?",
          answer:
            "No. The logo is one part. A brand identity also sets colours, typography and how everything looks together.",
        },
      ],
      related: ["Brand Identity Design", "Graphic Design"],
    },
    {
      name: "Brand Identity Design",
      icon: "identity",
      summary: "Colours, type and visual rules that make a brand consistent everywhere.",
      keywords: ["branding", "brand guidelines", "visual identity"],
      overview:
        "Brand identity design defines how a business looks across every touchpoint: logo use, colour, typography, imagery and layout rules that keep new material consistent.",
      offers: [
        "Colour and typography system",
        "Logo usage rules",
        "Visual style direction",
        "A practical brand guide",
      ],
      features: [
        "Consistent design language",
        "Reusable templates",
        "Accessible colour pairs",
        "Clear do and don't examples",
      ],
      useCases: ["Launching a brand", "Unifying scattered material", "Preparing to scale a team"],
      audience: ["Founders", "Marketing teams", "Growing organisations"],
      faqs: [
        {
          question: "What is included in a brand identity?",
          answer:
            "Typically the logo system, colour palette, typefaces, image style and guidance on using them.",
        },
      ],
      related: ["Logo Design", "Social Media Creatives", "Presentation Design"],
    },
    {
      name: "Graphic Design",
      icon: "graphic",
      summary: "Visual material for print and screen that communicates clearly.",
      keywords: ["graphics", "brochure", "flyer", "print design"],
      overview:
        "Graphic design arranges type, imagery and colour so a message is understood quickly, whether it appears in a brochure, on packaging or on a screen.",
      offers: [
        "Marketing and information material",
        "Layouts for print and digital",
        "Infographics",
        "Adaptations across sizes",
      ],
      features: ["On-brand styling", "Print-ready files", "Clear hierarchy", "Editable sources"],
      useCases: ["Brochures and flyers", "Product sheets", "Reports and infographics"],
      audience: ["Businesses", "Schools and institutes", "Event organisers"],
      faqs: [
        {
          question: "What formats can graphic design be delivered in?",
          answer:
            "Common formats are PDF for print and PNG, JPG or SVG for screens. Tell us where the design will be used.",
        },
      ],
      related: ["Poster & Banner Design", "Logo Design"],
    },
    {
      name: "UI/UX Design",
      icon: "interface",
      summary: "Interfaces for websites and apps that are clear to use.",
      keywords: ["ui", "ux", "user interface", "user experience", "wireframe", "prototype"],
      overview:
        "UI/UX design shapes how a digital product works and looks. UX covers the journey and structure; UI covers the screens, controls and visual detail people interact with.",
      offers: [
        "User journeys and wireframes",
        "Screen design",
        "Clickable prototypes",
        "A design system for developers",
      ],
      features: [
        "Mobile-first layouts",
        "Accessibility consideration",
        "Reusable components",
        "Developer hand-off",
      ],
      useCases: ["New apps and websites", "Redesigning a confusing flow", "Dashboards and tools"],
      audience: ["Product teams", "Startups", "Businesses modernising software"],
      faqs: [
        {
          question: "What is the difference between UI and UX?",
          answer:
            "UX is how easy and logical the product is to use. UI is the visual interface you see and touch.",
        },
        {
          question: "Why design before building?",
          answer: "Changing a prototype is much quicker than changing finished software.",
        },
      ],
      related: ["Brand Identity Design", "Graphic Design"],
    },
    {
      name: "Social Media Creatives",
      icon: "social",
      summary: "Post, story and cover designs that keep your feed recognisably yours.",
      keywords: ["instagram", "social posts", "stories", "carousel"],
      overview:
        "Social media creatives are the images and layouts published on social platforms, sized for each format and styled consistently so people recognise the brand while scrolling.",
      offers: [
        "Post and story designs",
        "Carousel layouts",
        "Profile and cover artwork",
        "Reusable templates",
      ],
      features: [
        "Platform-ready sizes",
        "Consistent brand style",
        "Readable on small screens",
        "Campaign sets",
      ],
      useCases: ["Regular content calendars", "Product announcements", "Festival and offer posts"],
      audience: ["Local businesses", "Creators", "Marketing teams"],
      faqs: [
        {
          question: "Can I get templates to reuse?",
          answer: "Yes, ask for templates when you enquire so they are part of the scope.",
        },
      ],
      related: ["Poster & Banner Design", "Video & Motion Graphics", "Brand Identity Design"],
    },
    {
      name: "Poster & Banner Design",
      icon: "poster",
      summary: "Posters and banners that read well at a glance, online or on a wall.",
      keywords: ["poster", "banner", "hoarding", "flex", "event design"],
      overview:
        "Poster and banner design focuses a single message so it can be taken in within seconds, with sizes and resolution prepared for print or web.",
      offers: [
        "Event and promotional posters",
        "Web and display banners",
        "Large-format print artwork",
        "Size variations",
      ],
      features: ["Strong visual hierarchy", "Print-ready resolution", "On-brand colours"],
      useCases: ["Events and launches", "Shop promotions", "Campaign banners"],
      audience: ["Event organisers", "Retailers", "Institutions"],
      faqs: [
        {
          question: "What details should I send for a poster?",
          answer:
            "The headline, date, place, contact details, final size and any logos or photos to include.",
        },
      ],
      related: ["Graphic Design", "Social Media Creatives"],
    },
    {
      name: "Presentation Design",
      icon: "presentation",
      summary: "Slide decks that make an argument easy to follow.",
      keywords: ["pitch deck", "powerpoint", "slides"],
      overview:
        "Presentation design turns content into a clear sequence of slides, with consistent layouts, legible charts and visuals that support the speaker.",
      offers: [
        "Story and slide structure",
        "Slide layouts and templates",
        "Charts and diagrams",
        "Editable files",
      ],
      features: ["Consistent master layouts", "Readable data visuals", "Brand-aligned styling"],
      useCases: ["Investor pitches", "Company profiles", "Training material"],
      audience: ["Founders", "Sales teams", "Trainers and students"],
      faqs: [
        {
          question: "Do I need to have the content ready?",
          answer:
            "A rough outline is enough to begin. Share what you want the audience to decide or remember.",
        },
      ],
      related: ["Brand Identity Design", "Graphic Design"],
    },
    {
      name: "Video & Motion Graphics",
      icon: "video",
      summary: "Edited video and animated graphics for explaining and promoting.",
      keywords: ["video editing", "animation", "motion design", "reels", "explainer"],
      overview:
        "Video and motion graphics combine footage, animated type and shapes, and sound to explain an idea or promote a product in less time than text would take.",
      offers: [
        "Video editing",
        "Animated titles and explainers",
        "Short-form social video",
        "Captions and format variations",
      ],
      features: ["Vertical, square and wide formats", "Brand-consistent animation", "Captioning"],
      useCases: ["Product explainers", "Reels and short videos", "Course and event videos"],
      audience: ["Businesses", "Educators", "Creators"],
      faqs: [
        {
          question: "What are motion graphics?",
          answer:
            "Motion graphics are designed elements such as text, icons and shapes that are animated to communicate information.",
        },
      ],
      related: ["Social Media Creatives", "Presentation Design"],
    },
  ],

  "business-consulting": supplied([
    "Digital Business Consulting",
    "Technology Consulting",
    "Business Automation",
    "Digital Transformation",
    "Business Strategy",
    "AI Adoption Consulting",
    "Workflow Optimization",
    "Digital Product Consulting",
  ]),
  "wellness-lifestyle": supplied([
    "Meditation Technology",
    "Digital Wellness Platforms",
    "Dream Journaling",
    "Sleep & Relaxation Experiences",
    "AI-Powered Wellness",
    "Personal Wellness Applications",
  ]),
  "research-innovation": supplied([
    "AI Research",
    "Emerging Technology Research",
    "Experimental AI Development",
    "New Product Innovation",
    "Technology Prototyping",
    "Advanced Software Research",
    "Intelligent System Development",
  ]),
};

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export type NamedEntry = {
  number: string;
  category: Category;
  service: Service;
  slug: string;
};
export type MissingEntry = { number: string; category: Category; service: null; slug: null };
export type Entry = NamedEntry | MissingEntry;

/** Every slot in display order, numbered "category.position". */
export const entries: Entry[] = categories.flatMap((category, categoryIndex) =>
  inventory[category.id].map((service, index): Entry => {
    const number = `${String(categoryIndex + 1).padStart(2, "0")}.${String(index + 1).padStart(2, "0")}`;
    return service
      ? { number, category, service, slug: slugify(service.name) }
      : { number, category, service: null, slug: null };
  }),
);

export const namedEntries = entries.filter((entry): entry is NamedEntry => entry.service !== null);

export const entriesIn = (categoryId: CategoryId) =>
  entries.filter((entry) => entry.category.id === categoryId);

export const namedIn = (categoryId: CategoryId) =>
  namedEntries.filter((entry) => entry.category.id === categoryId);

export const findBySlug = (slug: string) => namedEntries.find((entry) => entry.slug === slug);

export function relatedTo(entry: NamedEntry, limit = 3): NamedEntry[] {
  const explicit = (entry.service.related ?? [])
    .map((name) => findBySlug(slugify(name)))
    .filter((found): found is NamedEntry => found !== undefined);
  const fallback = namedIn(entry.category.id).filter((other) => other.slug !== entry.slug);
  return (explicit.length > 0 ? explicit : fallback).slice(0, limit);
}
