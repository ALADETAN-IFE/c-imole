import type { SanityProject } from "@/lib/sanity";

export const FALLBACK_PROJECTS: SanityProject[] = [
  {
    _id: "project-voyvista",
    title: "VOYVISTA",
    slug: "voyvista",
    subtitle: "Travel & Tourism Experience",
    summary:
      "VoyVista is a Nigeria tourism platform designed to help people discover cultural sites, adventurous destinations and unique travel experiences across Nigeria. It is a digital tourism platform connecting travelers with Nigeria's destinations, culture and experiences.",
    accentColor: "#008751",
    cardImageUrl: "/assets/portfolio/voyvista-mockup.png",
    heroImageUrl: "/assets/portfolio/voyvista-mockup.png",
    imagePosition: "right",
    order: 1,
    sections: [
      {
        _key: "voyvista-overview",
        _type: "richTextSection",
        heading: "Overview",
        paragraphs: [
          "VoyVista is a travel and tourism platform designed to help users discover destinations, explore unique experiences, and plan their trips with ease.",
          "The goal was to create a visually engaging experience that makes travel discovery feel exciting while keeping the journey from discovery to planning simple and intuitive.",
          "As part of a two-designer team, I contributed to the research phase, design, and prototyping.",
        ],
      },
      {
        _key: "voyvista-challenge",
        _type: "richTextSection",
        heading: "Challenge",
        paragraphs: [
          "Planning a trip can involve searching across multiple platforms for destinations, attractions, experiences, and useful travel information. This can make the process feel overwhelming, time consuming, and disconnected.",
        ],
        callout:
          "Our challenge was to create a travel experience that brings discovery and planning together in a clear and engaging way.",
      },
      {
        _key: "voyvista-audience",
        _type: "audienceBannerSection",
        heading: "Target Users",
        audiences: ["Leisure Travelers", "Young Travelers", "First Time Visitors"],
      },
      {
        _key: "voyvista-research",
        _type: "bulletListSection",
        heading: "Research",
        intro:
          "We conducted research to understand how people discover destinations and what influences their travel decisions. We focused on questions such as:",
        items: [
          "What information do travelers look for before choosing a destination?",
          "What makes a travel website trustworthy?",
          "How important are images when discovering destinations?",
          "What makes trip planning feel easy?",
          "What information should be immediately accessible?",
        ],
      },
      {
        _key: "voyvista-findings",
        _type: "bulletListSection",
        heading: "Research Findings",
        items: [
          "Travelers want accurate information about destinations, including activities, costs, accommodation, safety, and transportation before making decisions.",
          "High-quality images help travelers understand the destination and strongly influence where they choose to visit.",
          "Users prefer platforms that make it easy to compare destinations, discover activities, and organize their trips in one place.",
          "Travelers are more interested in authentic local culture, food, people, and experiences than generic tourist attractions.",
          "Travelers want important information, recommendations, contact details, and booking options to be easily accessible without unnecessary steps.",
        ],
        calloutTitle: "Key Insights",
        calloutBody:
          "Travelers are more likely to choose and trust a destination when information is clear, visuals are engaging, experiences feel authentic, and trip planning is simple.",
      },
      {
        _key: "voyvista-tools",
        _type: "toolsBannerSection",
        heading: "Tools",
        tools: [{ name: "Figma" }, { name: "Google Forms" }],
      },
      {
        _key: "voyvista-needs",
        _type: "titledItemsSection",
        heading: "User Needs",
        intro: "From the research, we identified five major needs:",
        items: [
          { title: "Discover", description: "Visually inspiring destination discovery." },
          { title: "Explore", description: "Easy ways to explore culture, food, and activities." },
          { title: "Trust", description: "Clear, reliable, and well-structured information." },
          { title: "Plan", description: "Simple trip organization without unnecessary complexity." },
          { title: "Act", description: "Direct access to booking, contact, and next-step planning." },
        ],
      },
      {
        _key: "voyvista-process",
        _type: "designProcessSection",
        heading: "Design Process",
        steps: ["Empathize", "Define", "Ideate", "Prototype", "Test"],
      },
      {
        _key: "voyvista-features",
        _type: "titledItemsSection",
        heading: "Key Features",
        items: [
          {
            title: "Destination Discovery",
            description: "Visual-first destination browsing across Nigeria's cultural and adventure hotspots.",
          },
          {
            title: "Destination Details",
            description: "Clear breakdown of activities, costs, accommodation, safety, and transport.",
          },
          {
            title: "Experiences",
            description: "Curated local culture, food, and authentic community experiences.",
          },
          {
            title: "Clear Navigation",
            description: "Predictable information architecture guiding users from discovery to trip planning.",
          },
          {
            title: "Strong CTAs",
            description: "Accessible booking and inquiry actions without extra friction.",
          },
        ],
      },
      {
        _key: "voyvista-learned",
        _type: "bulletListSection",
        heading: "What I Learned",
        intro:
          "Working on VoyVista reinforced that great travel experiences balance inspiring visuals with practical clarity. Key takeaways included:",
        items: [
          "Designing for visual-first discovery",
          "Structuring clear information architecture",
          "Collaborating effectively in a two-designer team",
          "Turning user research insights into clear product decisions",
        ],
      },
    ],
    closingNote:
      'VoyVista is designed to make travel discovery feel less overwhelming and more inspiring. Helping travelers move from "Where should I go?" to "I\'m ready to explore."',
  },
  {
    _id: "project-elisha-global-logistic",
    title: "ELISHA GLOBAL LOGISTIC",
    slug: "elisha-global-logistic",
    subtitle: "Reliable Pickup & Delivery",
    summary:
      "A logistics management web application designed to help businesses track and manage the movement of documents, raw food items, and other goods from dispatch to delivery.",
    accentColor: "#1565C0",
    cardImageUrl: "/assets/portfolio/elisha-mockup.png",
    heroImageUrl: "/assets/portfolio/elisha-mockup.png",
    imagePosition: "left",
    order: 2,
    sections: [
      {
        _key: "elisha-problem",
        _type: "richTextSection",
        heading: "Problem Statement",
        paragraphs: [
          "Businesses and individuals in Lagos, Nigeria often face challenges moving documents, raw food items, and other goods from one location to another. Delivery delays, poor coordination, and limited visibility into delivery progress can make local logistics stressful and inefficient. Customers may also struggle to communicate with dispatch riders or know the status of their deliveries.",
        ],
      },
      {
        _key: "elisha-solution",
        _type: "richTextSection",
        heading: "Possible Solution",
        paragraphs: [
          "Elisha Global is a logistics management web application designed to help businesses track and manage the movement of documents, raw food items, and other goods from dispatch to delivery.",
        ],
      },
      {
        _key: "elisha-overview",
        _type: "richTextSection",
        heading: "Overview",
        paragraphs: [
          "Elisha Global Logistics is a logistics management web application designed to simplify the movement of documents, raw food items, and other goods within Lagos, Nigeria. The platform provides businesses and individuals with an efficient way to schedule deliveries, manage dispatch operations, monitor delivery progress, and coordinate with dispatch riders.",
          "As part of a three-designer team, I led the UX research, structured the design process, defined the user experience, and ensured the platform met the needs of businesses and individuals managing local deliveries within Lagos, Nigeria.",
        ],
      },
      {
        _key: "elisha-goals",
        _type: "richTextSection",
        heading: "Goals",
        paragraphs: [
          "Elisha Global Logistics aims to simplify and improve local logistics operations within Lagos, Nigeria, through an efficient and user-friendly web application.",
        ],
      },
      {
        _key: "elisha-audience",
        _type: "audienceBannerSection",
        heading: "Target Audience",
        audiences: ["Small & Medium Businesses", "Individuals", "Dispatch Riders"],
      },
      {
        _key: "elisha-research",
        _type: "bulletListSection",
        heading: "User Research",
        intro:
          "The purpose of the research was to understand how individuals and businesses in Lagos manage local deliveries, the difficulties they encounter, and the solutions they expect from a logistics management platform.",
        items: [
          "How do you currently manage local deliveries within Lagos?",
          "What challenges do you experience when booking delivery services?",
          "How do you track active orders?",
          "What factors influence your trust in a logistics service?",
          "What features would make an ideal delivery management system?",
        ],
      },
      {
        _key: "elisha-findings",
        _type: "bulletListSection",
        heading: "Research Findings",
        items: [
          "Users want clarity on where their goods are and when they will likely arrive.",
          "Users often need to contact dispatch riders directly to obtain delivery information.",
          "Managing multiple deliveries manually creates stress for businesses.",
          "Delayed deliveries and lack of tracking significantly hurt delivery experiences.",
        ],
      },
      {
        _key: "elisha-tools",
        _type: "toolsBannerSection",
        heading: "Tools",
        tools: [{ name: "Figma" }, { name: "Google Forms" }],
      },
      {
        _key: "elisha-process",
        _type: "designProcessSection",
        heading: "Design Process",
        steps: ["Empathize", "Define", "Ideate", "Prototype", "Test"],
      },
      {
        _key: "elisha-features",
        _type: "titledItemsSection",
        heading: "Key Features",
        items: [
          {
            title: "Logistics Dashboard",
            description:
              "A centralized dashboard providing an overview of delivery activities, pending requests, completed deliveries, and dispatch operations.",
          },
          {
            title: "Delivery Booking",
            description:
              "Users can easily schedule deliveries by providing pickup address, recipient details, item descriptions, and delivery instructions.",
          },
          {
            title: "Real-Time Delivery Tracking",
            description:
              "Users can monitor delivery progress and stay informed about the movement of their goods from pickup to destination.",
          },
          {
            title: "Delivery History",
            description:
              "Provides a record of completed and previous deliveries for easy reference and record keeping.",
          },
          {
            title: "Notifications and Alerts",
            description:
              "Keeps users informed about delivery confirmations, rider assignments, and important delivery updates.",
          },
          {
            title: "Dispatch Rider Management",
            description:
              "Enables administrators to assign deliveries to dispatch riders, manage rider availability, and monitor delivery assignments.",
          },
          {
            title: "Delivery Reports and Analytics",
            description:
              "Offers insights into delivery activities, completed requests, and operational performance to support business decisions.",
          },
        ],
      },
    ],
    closingNote:
      "Designing the Elisha Global Logistics web application focused on solving real logistics challenges in Lagos, Nigeria by improving visibility, dispatch coordination, and delivery tracking.",
  },
  {
    _id: "project-class-sync",
    title: "CLASS-SYNC",
    slug: "class-sync",
    subtitle: "Academic & Social Organizer for Students",
    summary:
      "Class-Sync is a mobile app designed to help university students seamlessly manage their academic and social lives in one platform. By combining a smart academic planner, social event organizer, Class-Sync empowers students to stay on top of their coursework while remaining socially engaged and mentally balanced.",
    accentColor: "#00555A",
    cardImageUrl: "/assets/portfolio/class-sync-mockup.png",
    heroImageUrl: "/assets/portfolio/class-sync-mockup.png",
    imagePosition: "right",
    order: 3,
    sections: [
      {
        _key: "class-sync-problem",
        _type: "richTextSection",
        heading: "Problem Statement",
        paragraphs: [
          "University students often struggle to balance coursework, assignment deadlines, study groups, and campus social life across fragmented calendars, messaging apps, and notes.",
        ],
      },
      {
        _key: "class-sync-solution",
        _type: "richTextSection",
        heading: "Possible Solution",
        paragraphs: [
          "Class-Sync unifies class schedules, deadline reminders, study groups, and campus social events into one intuitive mobile companion designed for student life.",
        ],
      },
      {
        _key: "class-sync-goals",
        _type: "richTextSection",
        heading: "Goals & Responsibility",
        paragraphs: [
          "Empower students to stay ahead of academic deadlines without sacrificing social connection or mental well-being.",
        ],
        callout: "Role: UX Research, Empathy Mapping, Personas, Wireframing, UI Design & Prototyping.",
      },
      {
        _key: "class-sync-tools",
        _type: "toolsBannerSection",
        heading: "Tools",
        tools: [{ name: "Figma" }, { name: "Google Forms" }],
      },
      {
        _key: "class-sync-process",
        _type: "designProcessSection",
        heading: "Design Process",
        steps: ["Empathize", "Define", "Ideate", "Prototype", "Test"],
      },
      {
        _key: "class-sync-features",
        _type: "titledItemsSection",
        heading: "Key Features",
        items: [
          {
            title: "Smart Academic Planner",
            description: "Track classes, assignments, and exams in one unified schedule.",
          },
          {
            title: "Event & Deadline Reminders",
            description: "Timely countdowns and alerts for upcoming campus events and coursework.",
          },
          {
            title: "Study Groups",
            description: "Discover and join course-specific study groups and exam prep sessions.",
          },
          {
            title: "Anonymous Campus Space",
            description: "Safe community feed for students to share thoughts and connect.",
          },
        ],
      },
    ],
    closingNote:
      "Class-Sync is a mobile application that assists college students manage both their academic and social life in an app.",
  },
  {
    _id: "project-foodie-fi",
    title: "FOODIE-FI",
    slug: "foodie-fi",
    subtitle: "CRAVE, TAP, EAT",
    summary:
      "A mobile food app that helps users discover local restaurants, order their favorite meals, and track deliveries in real time.",
    accentColor: "#F57C00",
    cardImageUrl: "/assets/portfolio/foodie-fi-mockup.png",
    heroImageUrl: "/assets/portfolio/foodie-fi-mockup.png",
    imagePosition: "left",
    order: 4,
    sections: [
      {
        _key: "foodie-problem",
        _type: "richTextSection",
        heading: "Problem Statement",
        paragraphs: [
          "Ordering food online often feels cluttered and unreliable when users cannot easily browse local restaurants, compare dishes, or track delivery progress accurately.",
        ],
      },
      {
        _key: "foodie-solution",
        _type: "richTextSection",
        heading: "Solution Statement",
        paragraphs: [
          "Foodie-Fi provides a streamlined mobile ordering experience connecting diners with local restaurants, clear dish previews, fast checkout, and live delivery tracking.",
        ],
      },
      {
        _key: "foodie-goals",
        _type: "richTextSection",
        heading: "Goals",
        paragraphs: [
          "Create an intuitive, visually appetizing food discovery and delivery flow that takes users from craving to doorstep with minimal friction.",
        ],
      },
      {
        _key: "foodie-tools",
        _type: "toolsBannerSection",
        heading: "Tools",
        tools: [{ name: "Figma" }, { name: "Google Forms" }],
      },
      {
        _key: "foodie-research",
        _type: "bulletListSection",
        heading: "User Research",
        intro:
          "We interviewed everyday food-delivery users to understand what drives trust and speed when ordering meals:",
        items: [
          "How do you currently discover local restaurants?",
          "What frustrates you most when ordering food online?",
          "What helps you decide between two restaurants?",
          "How important is live order tracking after checkout?",
        ],
        calloutTitle: "Research Takeaway",
        calloutBody:
          "Users need a food-ordering experience that is convenient, transparent, and reliable. Foodie-Fi prioritizes restaurant discovery, clear food information, streamlined checkout, and real-time delivery tracking.",
      },
      {
        _key: "foodie-process",
        _type: "designProcessSection",
        heading: "Design Process",
        steps: ["Empathize", "Define", "Ideate", "Prototype", "Test"],
      },
      {
        _key: "foodie-features",
        _type: "titledItemsSection",
        heading: "Key Features",
        items: [
          {
            title: "Filter Page",
            description: "Quickly narrow restaurants by cuisine, price, rating, and delivery time.",
          },
          {
            title: "Food Categories",
            description: "Visual category browsing for rice, snacks, salads, soups, and noodles.",
          },
          {
            title: "Restaurant Listing",
            description: "Clean restaurant cards with ratings, offers, and popular dishes.",
          },
          {
            title: "Track Order",
            description: "Live map and step-by-step delivery status from kitchen to doorstep.",
          },
          {
            title: "Add to Cart",
            description: "Simple quantity controls and transparent order summary before checkout.",
          },
        ],
      },
    ],
    closingNote:
      "Foodie-Fi brings local food discovery, fast ordering, and reliable real-time tracking together in one cohesive mobile experience.",
  },
];

export function getFallbackProjectBySlug(slug: string): SanityProject | null {
  return FALLBACK_PROJECTS.find((p) => p.slug === slug) ?? null;
}
