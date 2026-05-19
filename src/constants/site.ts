import type { AppRole, DashboardMetric, NavItem } from "@/types";

export const siteConfig = {
  name: "Nova Worldwide",
  tagline: "Bespoke environments for ambitious brands.",
  description:
    "Nova Worldwide creates premium exhibition, retail, product, and workplace experiences for global business leaders.",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  email: "studio@nova-worldwide.com",
  phone: "+1 (212) 555-0198",
  address: "520 Madison Avenue, New York, NY",
};

export const publicNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/projects" },
  { label: "Products", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Work",
    links: [
      { label: "Services", href: "/services" },
      { label: "Projects", href: "/projects" },
      { label: "Products", href: "/products" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export const heroSlides = [
  {
    eyebrow: "Luxury Business Environments",
    title: "Exhibition architecture that turns attention into trust.",
    copy: "Strategy, spatial design, fabrication, installation, and digital storytelling for brands that need every square meter to perform.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85",
  },
  {
    eyebrow: "Worldwide Delivery",
    title: "From flagship booths to permanent showrooms.",
    copy: "A single operating partner for premium launches, roadshows, retail installations, and enterprise hospitality spaces.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=85",
  },
];

export const stats = [
  { value: "280+", label: "brand environments" },
  { value: "42", label: "markets delivered" },
  { value: "98%", label: "repeat client rate" },
  { value: "24/7", label: "global production desk" },
];

export const services = [
  {
    title: "Custom Stand Design",
    slug: "custom-stand-design",
    description:
      "Premium 3D concepts, visitor journey planning, lighting strategy, and material direction for flagship exhibition moments.",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Build & Installation",
    slug: "build-installation",
    description:
      "Precision fabrication, logistics, venue compliance, installation, and on-site production management in one accountable workflow.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Luxury Product Showcases",
    slug: "product-showcases",
    description:
      "Museum-grade displays, retail fixtures, launch plinths, and sensory product galleries designed for premium conversion.",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Brand Experience Systems",
    slug: "brand-experience-systems",
    description:
      "Content walls, lead capture, hospitality zones, analytics instrumentation, and post-show performance reporting.",
    image:
      "https://images.unsplash.com/photo-1515169067865-5387ec356754?auto=format&fit=crop&w=1200&q=85",
  },
];

export const projects = [
  {
    title: "Aurelian Mobility",
    category: "Flagship Expo Pavilion",
    location: "Munich",
    year: "2026",
    size: "620 sqm",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=85",
  },
  {
    title: "Maison Veyron",
    category: "Luxury Product Gallery",
    location: "Dubai",
    year: "2025",
    size: "180 sqm",
    image:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1400&q=85",
  },
  {
    title: "Northstar Capital",
    category: "Investor Experience Suite",
    location: "Singapore",
    year: "2025",
    size: "95 sqm",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1400&q=85",
  },
  {
    title: "Caldera Labs",
    category: "Interactive Launch Booth",
    location: "Las Vegas",
    year: "2024",
    size: "240 sqm",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=85",
  },
];

export const products = [
  {
    name: "Monolith Reception Bar",
    slug: "monolith-reception-bar",
    category: "Hospitality",
    price: 14800,
    image:
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=85",
    description:
      "A modular stone-look reception counter with integrated storage, LED accenting, and premium cable management.",
  },
  {
    name: "Halo Product Plinth",
    slug: "halo-product-plinth",
    category: "Display",
    price: 6200,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85",
    description:
      "A luminous product pedestal with glass vitrine options, RFID trigger support, and Cloudinary-managed media screens.",
  },
  {
    name: "Atrium Meeting Pod",
    slug: "atrium-meeting-pod",
    category: "Meeting",
    price: 22800,
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
    description:
      "A reusable acoustic meeting suite for trade floors, showrooms, and executive briefings.",
  },
];

export const testimonials = [
  {
    name: "Elena Marceau",
    role: "Global Events Director",
    company: "Aurelian Mobility",
    quote:
      "Nova gave us the calmest major launch we have ever run. The environment felt expensive, intelligent, and operationally effortless.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=85",
  },
  {
    name: "Rohan Mehta",
    role: "Chief Revenue Officer",
    company: "Caldera Labs",
    quote:
      "They understood the business outcome, not just the booth. Our meetings, scans, and press mentions all moved sharply upward.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=85",
  },
  {
    name: "Sophia Bennett",
    role: "Brand Principal",
    company: "Maison Veyron",
    quote:
      "The finish quality was closer to a luxury retail flagship than an event build. That changed how buyers behaved in the space.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=85",
  },
];

export const faqs = [
  {
    question: "Do you manage both design and fabrication?",
    answer:
      "Yes. Nova handles strategy, 3D design, engineering, fabrication, logistics, installation, show support, dismantle, and storage.",
  },
  {
    question: "Can sellers manage their own products?",
    answer:
      "Seller dashboards include product creation, gallery upload, order visibility, and performance analytics for owned products.",
  },
  {
    question: "How are media assets organized?",
    answer:
      "Cloudinary uploads are grouped by folder, entity, and role workflow, with optimized delivery URLs stored in Prisma.",
  },
  {
    question: "Is the CMS draft based?",
    answer:
      "Blog content supports TipTap rich text, Markdown, SEO metadata, categories, slugs, and draft or published status.",
  },
];

export const blogPosts = [
  {
    title: "How premium exhibition design creates measurable sales lift",
    slug: "premium-exhibition-design-sales-lift",
    excerpt:
      "A practical framework for connecting spatial design decisions to qualified meetings, dwell time, and pipeline quality.",
    date: "May 12, 2026",
    category: "Strategy",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=85",
    content:
      "Luxury exhibition design is most valuable when it combines brand theater with measurable commercial intent. The best spaces choreograph attention, qualify visitors quickly, and give sales teams rooms where serious conversations can happen.",
  },
  {
    title: "The executive guide to reusable trade show architecture",
    slug: "reusable-trade-show-architecture",
    excerpt:
      "Reusable systems can still feel bespoke when the design language, material strategy, and content surfaces are planned together.",
    date: "April 28, 2026",
    category: "Operations",
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=85",
    content:
      "A reusable exhibition system should not look modular by default. With the right kit of parts, each deployment can be tuned for the market, venue, and product story without rebuilding from zero.",
  },
  {
    title: "Designing hospitality zones that convert high-value buyers",
    slug: "hospitality-zones-high-value-buyers",
    excerpt:
      "Private meeting lounges, acoustic choices, lighting, and service rituals shape whether senior buyers stay long enough to commit.",
    date: "March 21, 2026",
    category: "Experience",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=85",
    content:
      "Hospitality areas work best when they are designed as business instruments. A strong lounge sets expectations, protects conversation quality, and makes the next commercial step feel natural.",
  },
];

export const adminMetrics: DashboardMetric[] = [
  { label: "Revenue", value: "$2.84M", delta: "+18.4%" },
  { label: "Orders", value: "1,248", delta: "+11.2%" },
  { label: "Active Sellers", value: "84", delta: "+7.1%" },
  { label: "Lead Response", value: "12m", delta: "-21.0%" },
];

export const chartData = [
  { month: "Jan", revenue: 180, orders: 42, sellers: 18 },
  { month: "Feb", revenue: 240, orders: 58, sellers: 22 },
  { month: "Mar", revenue: 290, orders: 71, sellers: 28 },
  { month: "Apr", revenue: 360, orders: 96, sellers: 35 },
  { month: "May", revenue: 430, orders: 122, sellers: 43 },
  { month: "Jun", revenue: 510, orders: 148, sellers: 51 },
];

export const tasks = [
  { title: "Confirm venue rigging plan", status: "In progress", priority: "High", due: "Today" },
  { title: "Update Aurelian order timeline", status: "Review", priority: "Medium", due: "Tomorrow" },
  { title: "Approve hospitality samples", status: "Todo", priority: "Urgent", due: "May 22" },
];

export const orders = [
  { id: "NV-1048", client: "Aurelian Mobility", status: "In production", value: "$148,000" },
  { id: "NV-1047", client: "Maison Veyron", status: "Confirmed", value: "$92,400" },
  { id: "NV-1046", client: "Caldera Labs", status: "Shipped", value: "$61,800" },
];

export const dashboardMenus: Record<AppRole, NavItem[]> = {
  ADMIN: [
    { label: "Overview", href: "/admin" },
    { label: "Analytics", href: "/admin/analytics" },
    { label: "Users", href: "/admin/users" },
    { label: "Roles", href: "/admin/roles" },
    { label: "Products", href: "/admin/products" },
    { label: "Orders", href: "/admin/orders" },
    { label: "Blog CMS", href: "/admin/blog" },
    { label: "Media", href: "/admin/media" },
    { label: "Messages", href: "/admin/messages" },
    { label: "Settings", href: "/admin/settings" },
  ],
  EMPLOYEE: [
    { label: "Tasks", href: "/employee" },
    { label: "Assigned Orders", href: "/employee/orders" },
    { label: "Customers", href: "/employee/customers" },
    { label: "Profile", href: "/employee/profile" },
  ],
  SELLER: [
    { label: "My Products", href: "/seller" },
    { label: "Add Product", href: "/seller/add-product" },
    { label: "Orders", href: "/seller/orders" },
    { label: "Analytics", href: "/seller/analytics" },
    { label: "Profile", href: "/seller/profile" },
  ],
};
