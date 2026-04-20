/* ============================================================
   LSM.works — Content Data (Single Source of Truth)
   
   Edit this file to update all site copy. Components read
   from here so you never have to touch React code.
   
   Items marked {{PLACEHOLDER}} need your real data.
   ============================================================ */

export const siteConfig = {
  name: "LSM",
  fullName: "LSM — Full-Service Advertising Agency",
  tagline: "Growth marketing for franchise brands & multi-location businesses",
  description:
    "Nashville & Las Vegas advertising agency specializing in data-driven growth marketing for franchise brands. Advertising campaigns, SEO, web development, custom software, and creative content.",
  phone: "615.209.9041",
  phoneHref: "tel:+6152099041",
  email: "{{PLACEHOLDER_EMAIL}}",
  calendlyUrl: "{{PLACEHOLDER_CALENDLY_URL}}",
  googleReviewUrl: "{{PLACEHOLDER_GOOGLE_REVIEW_URL}}",
  googleRating: 4.9,
  googleReviewCount: "{{PLACEHOLDER_REVIEW_COUNT}}",
  founded: 2006,
  employeeCount: "30+",
  social: {
    twitter: "https://twitter.com/lsmworks",
    instagram: "https://www.instagram.com/lsm.works/",
    facebook: "https://www.facebook.com/LSM.Works/",
    linkedin: "https://www.linkedin.com/company/lsm-works/",
  },
  offices: [
    {
      city: "Nashville",
      address: "310 Seven Springs Way, #150",
      cityState: "Brentwood, TN 37027",
      mapUrl: "https://goo.gl/maps/qq4dECPHVqKHo3CF9",
      hours: "Mon–Fri 9 AM – 5 PM CST",
    },
    {
      city: "Las Vegas",
      address: "6671 S Las Vegas Blvd, #210",
      cityState: "Las Vegas, NV 89119",
      mapUrl: "https://goo.gl/maps/2WSUev8V7zak9u9t5",
      hours: "Mon–Fri 9 AM – 5 PM PST",
    },
  ],
};

export const navigation = [
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "The Method", href: "/method" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
];

export const services = [
  {
    title: "Advertising Campaigns",
    slug: "ads-campaigns",
    icon: "Megaphone",
    description:
      "Stand out in the digital landscape with data-driven ad campaigns across Google, Meta, and programmatic channels. We don't just run ads — we engineer profitable customer acquisition.",
    outcome: "More qualified leads at lower cost per acquisition",
    href: "/services#ads-campaigns",
  },
  {
    title: "SEO & Content",
    slug: "seo-and-content",
    icon: "Search",
    description:
      "Dominate organic search with technical SEO, content strategy, and local optimization. We build the foundation that generates leads while you sleep.",
    outcome: "Sustainable organic growth that compounds month over month",
    href: "/services#seo-and-content",
  },
  {
    title: "Web Development",
    slug: "web-development",
    icon: "Code",
    description:
      "Custom-built websites that look stunning and convert visitors into customers. Performance-optimized, mobile-first, and designed to grow with your business.",
    outcome: "A website that works as hard as your sales team",
    href: "/services#web-development",
  },
  {
    title: "Custom Software",
    slug: "custom-software",
    icon: "Cpu",
    description:
      "Streamline operations with tailor-made software solutions. From CRM integrations to custom dashboards, we build tools that give you a competitive edge.",
    outcome: "Automated workflows that save time and reduce errors",
    href: "/services#custom-software",
  },
  {
    title: "Social Media",
    slug: "social-media",
    icon: "Share2",
    description:
      "Strategic social media management that builds community and drives engagement. We handle the content, the calendar, and the conversations.",
    outcome: "An engaged audience that turns into paying customers",
    href: "/services#social-media",
  },
  {
    title: "Creative Content",
    slug: "creative",
    icon: "Palette",
    description:
      "From scroll-stopping graphics to compelling video and persuasive copy, our creative team makes your brand impossible to ignore.",
    outcome: "Brand assets that capture attention and tell your story",
    href: "/services#creative",
  },
];

export const methodology = {
  name: "The LSM Growth Loop",
  tagline: "Our proven 4-step framework for sustainable, measurable growth.",
  steps: [
    {
      number: "01",
      title: "Audit",
      icon: "ClipboardCheck",
      description:
        "We deep-dive into your current marketing, competitors, and market position. No guesswork — just data. You get a clear picture of where you stand and where the opportunities are.",
    },
    {
      number: "02",
      title: "Build",
      icon: "Wrench",
      description:
        "We architect the strategy, build the landing pages, set up tracking, create the ads, and prepare every asset. Everything is tested before a single dollar is spent.",
    },
    {
      number: "03",
      title: "Launch",
      icon: "Rocket",
      description:
        "Campaigns go live with real-time monitoring from day one. We optimize daily — not monthly — because speed compounds. Most clients see results within the first 30 days.",
    },
    {
      number: "04",
      title: "Scale",
      icon: "TrendingUp",
      description:
        "Once we find what works, we pour fuel on the fire. We scale winning campaigns, expand to new channels, and continuously improve your ROI.",
    },
  ],
};

export const caseStudies = [
  {
    client: "Mr. Rooter Plumbing",
    slug: "mr-rooter-plumbing",
    headline: "Boosts Revenue with Smarter Ad Strategy",
    metrics: [
      { value: "+27%", label: "Total Sales Increase" },
      { value: "+79%", label: "PPC-Attributed Revenue" },
      { value: "+50%", label: "Mainline Jobs Booked" },
    ],
    services: ["Advertising Campaigns"],
    industry: "Home Services",
    challenge:
      "Mr. Rooter Plumbing partnered with LSM in mid-2024 to strengthen digital performance and grow revenue across high-priority markets including Colorado, Tucson, and Washington.",
    solution:
      "LSM implemented landing page optimization, launched localized Google LSA accounts, reallocated budgets for efficiency, built daily ServiceTitan reporting dashboards, and continuously refined campaigns based on performance data.",
    resultSummary: "Driving Territory Growth Through Targeted Ad Campaigns",
  },
  {
    client: "European Wax Center",
    slug: "european-wax-center",
    headline: "Achieves 133% More Leads with Optimized Ad Strategy",
    metrics: [
      { value: "+133%", label: "Increase in Leads" },
      { value: "$14.80", label: "Cost Per Lead (40% reduction)" },
      { value: "+$5,038", label: "Avg Customer Spend Increase" },
    ],
    services: ["Advertising Campaigns", "Creative Content"],
    industry: "Beauty & Wellness",
    challenge:
      "European Wax Center's previous lead generation strategy was underperforming with high CPL and stagnating growth.",
    solution:
      "LSM implemented audience segmentation, designed scroll-stopping creatives, and deployed campaigns across high-traffic digital platforms with data-driven optimization.",
    resultSummary: "Redefining Lead Generation for Scalable Growth",
  },
  {
    client: "Five Star Painting",
    slug: "five-star-painting",
    headline: "300% Growth in Visibility with Strategic Ad Optimization",
    metrics: [
      { value: "+300%", label: "Growth in Visibility" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
    ],
    services: ["Advertising Campaigns"],
    industry: "Home Services",
    challenge: "Five Star Painting needed to dramatically increase brand visibility in competitive local markets.",
    solution: "LSM deployed strategic ad optimization across search and display channels to maximize reach and conversions.",
    resultSummary: "Strategic Ad Optimization Drives Massive Visibility Gains",
  },
  {
    client: "Ellie Mental Health",
    slug: "ellie-mental-health",
    headline: "Boosts Conversions with Full-Funnel Digital Strategy",
    metrics: [
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
    ],
    services: ["Advertising Campaigns", "SEO & Content"],
    industry: "Healthcare",
    challenge: "Ellie Mental Health needed a full-funnel digital strategy to boost conversions and grow their practice.",
    solution: "LSM built an integrated campaign combining paid search, SEO, and content to drive qualified patient leads.",
    resultSummary: "Full-Funnel Strategy Drives Conversion Growth",
  },
  {
    client: "Senior Helpers",
    slug: "senior-helpers",
    headline: "186% Lead Growth with Search + SEO Strategy",
    metrics: [
      { value: "+186%", label: "Lead Growth" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
    ],
    services: ["Advertising Campaigns", "SEO & Content"],
    industry: "Senior Care",
    challenge: "Senior Helpers needed to significantly increase lead generation across multiple franchise locations.",
    solution: "LSM combined paid search with an aggressive SEO strategy to dominate local search results.",
    resultSummary: "Search + SEO Strategy Powers Lead Generation",
  },
  {
    client: "Molly Maid",
    slug: "molly-maid",
    headline: "Strategic Advertising Boost in Conversions",
    metrics: [
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
    ],
    services: ["Advertising Campaigns"],
    industry: "Home Services",
    challenge: "Molly Maid needed a strategic advertising overhaul to boost conversions across franchise locations.",
    solution: "LSM restructured campaigns with targeted messaging and optimized bidding strategies.",
    resultSummary: "Strategic Advertising Drives Conversion Growth",
  },
  {
    client: "Buff City Soap",
    slug: "buff-city-soap",
    headline: "Boosting Store Visits Nationwide",
    metrics: [
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
    ],
    services: ["Advertising Campaigns", "Social Media"],
    industry: "Retail",
    challenge: "Buff City Soap wanted to drive more in-store visits across their growing franchise network.",
    solution: "LSM deployed geo-targeted campaigns and social media strategies to drive foot traffic nationwide.",
    resultSummary: "Nationwide Campaign Drives Store Visit Growth",
  },
  {
    client: "The Beverly Theater",
    slug: "the-beverly-theater",
    headline: "A Stage for Uncommon Cinematic Experiences",
    metrics: [
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
    ],
    services: ["Web Development", "Creative Content"],
    industry: "Entertainment",
    challenge: "The Beverly Theater needed a digital presence that matched the premium, artistic nature of their venue.",
    solution: "LSM designed and built a custom website with immersive visuals and seamless event booking integration.",
    resultSummary: "Premium Digital Experience for a Premium Venue",
  },
  {
    client: "City of Las Vegas",
    slug: "city-of-las-vegas",
    headline: "A Large-Scale Redesign for a Public-Facing Website",
    metrics: [
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
    ],
    services: ["Web Development"],
    industry: "Government",
    challenge: "The City of Las Vegas needed a modern, accessible website redesign to serve millions of residents and visitors.",
    solution: "LSM delivered a large-scale website redesign focused on accessibility, performance, and user experience.",
    resultSummary: "Modern Government Website Serving Millions",
  },
  {
    client: "[solidcore]",
    slug: "solidcore",
    headline: "Website Audit & Optimization for Better UX",
    metrics: [
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
    ],
    services: ["Web Development"],
    industry: "Fitness",
    challenge: "[solidcore] needed a comprehensive website audit to identify and fix UX issues affecting conversions.",
    solution: "LSM conducted a thorough UX audit and implemented optimizations to improve the user journey.",
    resultSummary: "UX Optimization Drives Better User Experience",
  },
  {
    client: "UFC Apex",
    slug: "ufc-apex",
    headline: "A State-of-the-Art Production Center for Live Events",
    metrics: [
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
      { value: "{{PLACEHOLDER}}", label: "{{PLACEHOLDER_METRIC}}" },
    ],
    services: ["Web Development", "Creative Content"],
    industry: "Sports & Entertainment",
    challenge: "UFC Apex needed a digital platform worthy of their world-class production facility.",
    solution: "LSM built a high-performance website showcasing the venue's capabilities with immersive media.",
    resultSummary: "World-Class Digital Platform for World-Class Events",
  },
];

export const testimonials = [
  {
    quote:
      "Centers that have opted into running digital ads as a region have seen significant growth and efficiency with their ad dollars.",
    name: "{{PLACEHOLDER_NAME}}",
    title: "{{PLACEHOLDER_TITLE}}",
    company: "{{PLACEHOLDER_COMPANY}}",
    metric: "{{PLACEHOLDER: e.g. +45% ad efficiency}}",
  },
  {
    quote:
      "LSM has gone above and beyond, serving as an extension to our online team and continually improving our online presence.",
    name: "{{PLACEHOLDER_NAME}}",
    title: "{{PLACEHOLDER_TITLE}}",
    company: "{{PLACEHOLDER_COMPANY}}",
    metric: "{{PLACEHOLDER: e.g. 2x online leads}}",
  },
  {
    quote:
      "Working with LSM has been a relief. I have more visibility, control, and better results into my marketing/recruiting spend than I have ever had before.",
    name: "{{PLACEHOLDER_NAME}}",
    title: "{{PLACEHOLDER_TITLE}}",
    company: "{{PLACEHOLDER_COMPANY}}",
    metric: "{{PLACEHOLDER: e.g. 3x ROI improvement}}",
  },
  {
    quote:
      "Since working with LSM, we've seen more leads from digital marketing than ever before — it's made a real difference. And the customer service is outstanding.",
    name: "{{PLACEHOLDER_NAME}}",
    title: "{{PLACEHOLDER_TITLE}}",
    company: "{{PLACEHOLDER_COMPANY}}",
    metric: "{{PLACEHOLDER: e.g. +120% lead volume}}",
  },
  {
    quote:
      "The team at LSM transformed our franchise marketing. They understand multi-location businesses in a way no other agency we've worked with has.",
    name: "{{PLACEHOLDER_NAME}}",
    title: "{{PLACEHOLDER_TITLE}}",
    company: "{{PLACEHOLDER_COMPANY}}",
    metric: "{{PLACEHOLDER: e.g. 186% lead growth}}",
  },
];

export const comparisonTable = {
  title: "LSM vs. Everyone Else",
  subtitle: "See why franchise brands choose LSM over traditional agencies.",
  rows: [
    {
      label: "Setup Fees",
      lsm: "$0 setup fees",
      lsmCheck: true,
      traditional: "Thousands in onboarding costs",
      traditionalCheck: false,
      needsConfirm: true,
    },
    {
      label: "Contract Length",
      lsm: "Month-to-month flexibility",
      lsmCheck: true,
      traditional: "12-month lock-in contracts",
      traditionalCheck: false,
      needsConfirm: true,
    },
    {
      label: "Launch Speed",
      lsm: "Live in under 30 days",
      lsmCheck: true,
      traditional: "60-90 day onboarding",
      traditionalCheck: false,
      needsConfirm: true,
    },
    {
      label: "Reporting Transparency",
      lsm: "Real-time dashboards you own",
      lsmCheck: true,
      traditional: "Monthly PDF reports with vanity metrics",
      traditionalCheck: false,
      needsConfirm: false,
    },
    {
      label: "Dedicated Strategist",
      lsm: "Named strategist on every account",
      lsmCheck: true,
      traditional: "Rotating account managers",
      traditionalCheck: false,
      needsConfirm: false,
    },
    {
      label: "Franchise Expertise",
      lsm: "Built for multi-location brands",
      lsmCheck: true,
      traditional: "One-size-fits-all approach",
      traditionalCheck: false,
      needsConfirm: false,
    },
  ],
};

export const promises = [
  {
    icon: "Zap",
    title: "Launch in Under 30 Days",
    description: "From kickoff to live campaigns — no 90-day onboarding.",
  },
  {
    icon: "Calendar",
    title: "Month-to-Month",
    description: "No long-term contracts. We earn your business every month.",
  },
  {
    icon: "MessageCircle",
    title: "24-Hour Response Guarantee",
    description: "Every question answered within one business day.",
  },
];

export const trustBadges = [
  { name: "Google Partner", src: "{{PLACEHOLDER_BADGE_URL}}", alt: "Google Partner Badge" },
  { name: "Meta Business Partner", src: "{{PLACEHOLDER_BADGE_URL}}", alt: "Meta Business Partner Badge" },
  { name: "BBB Accredited", src: "{{PLACEHOLDER_BADGE_URL}}", alt: "BBB Accredited Business Badge" },
];

export const clientLogos = [
  "Mr. Rooter Plumbing",
  "European Wax Center",
  "Five Star Painting",
  "Senior Helpers",
  "Molly Maid",
  "Buff City Soap",
  "City of Las Vegas",
  "[solidcore]",
  "UFC Apex",
  "The Beverly Theater",
  "Ellie Mental Health",
];

export const team = [
  {
    name: "Trevor Emerson",
    title: "Owner & CEO",
    bio: "Founded LSM in 2006 from a kitchen table. Trevor built LSM from a local SEO shop into a full-service advertising agency serving franchise brands nationwide.",
    slug: "trevor-emerson",
  },
  {
    name: "Jason Trautwein",
    title: "COO & Head of Creative",
    bio: "Jason leads LSM's creative vision and day-to-day operations, ensuring every campaign and deliverable meets the agency's high standards.",
    slug: "jason-trautwein",
  },
  {
    name: "Justin Harris",
    title: "VP of Business Development",
    bio: "Justin drives LSM's growth partnerships, connecting franchise brands with the marketing strategies they need to scale.",
    slug: "justin-harris",
  },
];

export const blogPosts = [
  {
    title: "Franchise Marketing Trends to Watch in 2025",
    slug: "franchise-marketing-trends-2025",
    excerpt:
      "The franchise marketing landscape is shifting fast. From AI-powered local campaigns to first-party data strategies, here are the trends that will define the next year.",
    date: "2025-03-15",
    readingTime: "6 min read",
    category: "Franchise Marketing",
  },
  {
    title: "Google Ads vs. Meta Ads: Where Should Franchises Spend?",
    slug: "google-ads-vs-meta-ads",
    excerpt:
      "Both platforms drive results, but the right mix depends on your franchise model, customer journey, and budget. Here's our data-backed breakdown.",
    date: "2025-02-28",
    readingTime: "8 min read",
    category: "Advertising",
  },
  {
    title: "The Local SEO Checklist Every Multi-Location Business Needs",
    slug: "seo-checklist-local-businesses",
    excerpt:
      "Managing SEO across 10, 50, or 100+ locations? This checklist covers the essentials — from Google Business Profile optimization to local link building.",
    date: "2025-02-10",
    readingTime: "5 min read",
    category: "SEO",
  },
];

export const stats = [
  { value: "20+", label: "Industries Served" },
  { value: "19", label: "Years of Experience" },
  { value: "200+", label: "Happy Clients" },
];
