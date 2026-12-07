const HTTP_URL_PATTERN = /^https?:\/\//i;

export const getValidCtas = (ctas) =>
  (Array.isArray(ctas) ? ctas : []).filter(
    (cta) =>
      cta?.label &&
      typeof cta.url === "string" &&
      HTTP_URL_PATTERN.test(cta.url.trim()),
  );

const professionalWork = [
  {
    id: "Qashr Digital Banking App",
    name: "Qashr Digital Banking App",
    description:
      "Building and refining Qashr’s digital banking experience across iOS and Android, spanning secure login, branded app experiences, money transfers, beneficiary management, savings, bill payments and Snap to Pay.",
    coverImage: "",
    companyName: "Qashr Technologies Nigeria Ltd",
    stack: ["React Native", "TypeScript", "REST APIs"],
    longDescription:
      "A cross-platform digital banking app bringing together everyday payments and financial services, including transfers, airtime and data purchases, utility bill payments, Snap Pay and referral rewards.",
    involvement:
      "Built and owned major customer-facing modules across the Qashr mobile app, taking features from implementation through integration into the wider banking experience. Worked across payments, transfers and rewards, with a focus on reliable, clear end-to-end user journeys.",
    contributions: [
      "Built and owned the referral rewards system, delivering the customer-facing experience for participating in and engaging with Qashr’s referral program.",
      "Developed airtime and data purchase flows, enabling customers to buy mobile top-ups through the app.",
      "Built utility bill payment experiences for customers to access and complete supported bill-payment journeys.",
      "Developed Snap Pay as a dedicated payment feature within the Qashr app.",
      "Built and refined transfer flows, including destination selection and beneficiary selection.",
      "Delivered updates across login, branded loading states and other core app experiences.",
    ],
    challenges: [
      "Bringing multiple payment and utility modules together in one cohesive banking experience while keeping each journey clear to customers.",
      "Maintaining consistency across transaction flows with different destinations, services and user decisions.",
      "Integrating feature-level work into a live app while preserving the usability of established banking journeys.",
    ],
    ctas: [
      { label: "App Store", url: "https://example.com/app-store" },
      { label: "Play Store", url: "https://example.com/play-store" },
    ],
  },
  {
    id: "Qashr Business Banking App",
    name: "Qashr Business Banking App",
    description:
      "Driving frontend and mobile development for Qashr Business, creating a digital banking platform for businesses to manage payments, transfers, beneficiaries and day-to-day financial operations.",
    coverImage: "",
    companyName: "Qashr Technologies Nigeria Ltd",
    stack: ["React Native", "Expo", "TypeScript"],
    longDescription:
      "A dedicated mobile banking product for business customers, with a frontend foundation for delivering business-focused financial workflows as the product evolves.",
    involvement:
      "Contributed to the mobile frontend foundation and business product experience, working with product and engineering stakeholders to shape the app’s direction and translate requirements into a maintainable mobile experience.",
    contributions: [
      "Contributed to the React Native and Expo foundation for the Qashr Business mobile app.",
      "Worked with product and engineering stakeholders on the proposed business offering and product improvements.",
      "Helped shape the mobile experience and frontend structure for a dedicated business-banking product.",
    ],
    challenges: [
      "Building a distinct business-banking experience while product requirements and workflows are evolving.",
      "Creating a frontend foundation that can support future business features and workflows.",
    ],
    ctas: [
      { label: "App Store", url: "https://example.com/app-store" },
      { label: "Play Store", url: "https://example.com/play-store" },
    ],
  },
  {
    id: "Glidaz Mobile App",
    name: "Glidaz Mobile App",
    description:
      "Contributing to the development of Glidaz, a social platform connecting aviation professionals and enthusiasts through community discussions, shared content, and industry learning resources.",
    coverImage: "",
    companyName: "Softcity Group",
    stack: ["React Native", "TypeScript", "REST APIs"],
    longDescription:
      "A social platform for aviation professionals, students and enthusiasts, bringing together networking, aviation content, learning resources and community discussions.",
    involvement:
      "Contributed to the mobile experience for an aviation community product, supporting features that help users connect, share content and engage with aviation-focused resources.",
    contributions: [
      "Contributed to mobile features for connecting aviation professionals, students and enthusiasts.",
      "Supported community content and discussion experiences centered on aviation.",
      "Helped deliver a mobile product spanning professional networking, educational resources and aviation interests.",
    ],
    challenges: [
      "Serving a diverse community, from aviation students and enthusiasts to working industry professionals.",
      "Bringing networking, learning resources and community content together in a cohesive mobile experience.",
    ],
    ctas: [
      { label: "App Store", url: "https://example.com/app-store" },
      { label: "Play Store", url: "https://example.com/play-store" },
    ],
  },
  {
    id: "Qashr Marketing Website",
    name: "Qashr Marketing Website",
    description:
      "Building and enhancing Qashr’s marketing website to showcase the platform, communicate its services and give prospective customers a clear path to explore Qashr.",
    coverImage: "",
    companyName: "Qashr Technologies Nigeria Ltd",
    stack: ['Next.js', 'React', 'TypeScript'],
    longDescription:
      "Qashr’s public marketing website introduces the brand and its financial services, helping prospective customers understand the product and explore what Qashr offers.",
    involvement:
      "Owned the website end to end, building the public-facing experience from implementation through delivery.",
    contributions: [
      "Built and owned the Qashr marketing website end to end.",
      "Developed pages that present Qashr’s brand and financial services to prospective customers.",
      "Integrated the Tawk.to customer-support chat widget into the website.",
    ],
    challenges: [
      "Translating Qashr’s product offering into a clear, cohesive public-facing web experience.",
      "Integrating customer-support access while maintaining a consistent website experience.",
    ],
    ctas: [{ label: "Live Website", url: "https://example.com/live" }],
  },
];

export default professionalWork;
