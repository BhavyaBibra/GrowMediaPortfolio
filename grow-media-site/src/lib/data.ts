export const CLIENTS = [
  { name: "Jeep", logo: "/logos/jeep.png", industry: "Automobile" },
  { name: "Citroën", logo: "/logos/citroen.png", industry: "Automobile" },
  { name: "Glenmore Estates", logo: "/logos/glenmore-estates.png", industry: "Real Estate" },
  { name: "Green Valley", logo: "/logos/green-valley.png", industry: "Real Estate" },
  { name: "Titan Helios", logo: "/logos/titan-helios.png", industry: "Fashion & Eyewear" },
  { name: "Titan Eye+", logo: "/logos/titan-eye-plus.png", industry: "Fashion & Eyewear" },
  { name: "HNH Group", logo: "/logos/hnh-group.png", industry: "Architecture" },
  { name: "Khaas", logo: "/logos/khaas.png", industry: "Food & Beverage" },
] as const;

export const ROSTER: { label: string; names: string[] }[] = [
  { label: "Automobile", names: ["Jeep", "Citroën", "Car Street"] },
  { label: "Real Estate", names: ["Glenmore Estates", "Green Valley"] },
  { label: "Architecture", names: ["HNH Group", "Dyna(X)"] },
  { label: "Fashion & Eyewear", names: ["Titan Helios", "Titan Eye+"] },
  {
    label: "Clothing",
    names: ["Trendcave India", "House of Shagun", "Kush Raj Roy", "Suri Sons"],
  },
  {
    label: "Food & Beverage",
    names: ["Khaas", "Drip Society", "Clubhouse", "Mizani", "Brewman", "Greko", "Loranngo"],
  },
];

export const INDUSTRIES = [
  "All",
  "Automobile",
  "Real Estate",
  "Architecture",
  "Fashion & Eyewear",
  "Food & Beverage",
] as const;

export const SERVICES = [
  {
    n: "01",
    title: "Social Media Management",
    body: "End-to-end handling of brand pages — content calendars, community management, and platform-specific strategy across Instagram, TikTok, and LinkedIn.",
  },
  {
    n: "02",
    title: "Content & Video Production",
    body: "Reels, campaign films, and product shoots designed to stop the scroll — produced in-house from concept to final cut.",
  },
  {
    n: "03",
    title: "Performance & Paid Ads",
    body: "Meta and Google ad campaigns engineered for lead generation, built and optimized around a data-driven acquisition funnel.",
  },
  {
    n: "04",
    title: "Branding & Creative Direction",
    body: "Brand identity, visual language, and campaign concepts tailored to each industry we work in — from automobile to F&B.",
  },
  {
    n: "05",
    title: "Influencer & Community Marketing",
    body: "Creator partnerships and community-building initiatives that extend brand reach beyond owned channels.",
  },
  {
    n: "06",
    title: "Growth Strategy & Consulting",
    body: "Channel strategy, competitor analysis, and growth roadmaps built around each client's specific business goals.",
  },
];

export const PROCESS = [
  { n: "01", t: "Discover", d: "Audit the brand, audience, and competitors" },
  { n: "02", t: "Create", d: "Produce content built for the platform and the goal" },
  { n: "03", t: "Launch", d: "Publish organically and push paid where it matters" },
  { n: "04", t: "Optimize", d: "Track leads and ROAS, then double down on what works" },
];

export const CONTACT = {
  phone: "89708-00003",
  phoneHref: "tel:+918970800003",
  email: "Inq.growmedia@gmail.com",
  emailHref: "mailto:Inq.growmedia@gmail.com",
};
