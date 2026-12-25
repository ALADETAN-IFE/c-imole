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
    secondaryColor: "#00555A",
    bulletColor: "#003F43",
    cardImageUrl: "/assets/portfolio/voyvista-mockup.png",
    heroImageUrl: "/assets/case-studies/voyvista/hero.png",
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
          "Planning a trip can involve searching across multiple platforms for destinations, attractions, experiences, and useful travel information. This can make the process feel overwhelming, time consuming, Disconnected.",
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
          "We conducted research to understand how people discover destinations and what influences their travel decisions.\nWe focused on questions such as:",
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
        headingVariant: "neutral",
        tools: [{ name: "Figma" }, { name: "Google Forms" }],
      },
      {
        _key: "voyvista-needs",
        _type: "titledItemsSection",
        heading: "User Needs",
        intro: "From the research, we identified five major needs:",
        items: [
          { title: "Discover", description: "Find interesting destinations easily" },
          { title: "Explore", description: "See what each destination has to offer." },
          { title: "Trust", description: "Access reliable and useful information." },
          {
            title: "Plan",
            description: "Organize activities and travel details without unnecessary complexity.",
          },
          {
            title: "Act",
            description: "Quickly access the information or service needed to continue planning.",
          },
        ],
      },
      {
        _key: "voyvista-ia",
        _type: "visualGallerySection",
        heading: "Information Architecture",
        intro:
          "We organized VoyVista around the main things travelers need when planning a trip",
        fullWidth: true,
        layout: "single",
        images: [
          {
            imageUrl: "/assets/case-studies/voyvista/ia.png",
            width: 1440,
            height: 1472,
          },
        ],
      },
      {
        _key: "voyvista-process",
        _type: "designProcessSection",
        heading: "Design Process",
        headingVariant: "neutral",
        steps: ["Empathize", "Define", "Ideate", "Prototype", "Test"],
      },
      {
        _key: "voyvista-wireframes",
        _type: "visualGallerySection",
        heading: "Wireframes",
        headingVariant: "neutral",
        layout: "grid-3",
        images: [
          {
            imageUrl: "/assets/case-studies/voyvista/wireframe-2.png",
            width: 1440,
            height: 1328,
          },
          {
            imageUrl: "/assets/case-studies/voyvista/wireframe-1.png",
            width: 1008,
            height: 4096,
          },
          {
            imageUrl: "/assets/case-studies/voyvista/wireframe-3.png",
            width: 1232,
            height: 992,
          },
        ],
      },
      {
        _key: "voyvista-features",
        _type: "titledItemsSection",
        heading: "Key Features",
        items: [
          {
            title: "Destination Discovery",
            description: "Browse destinations through visually engaging cards.",
          },
          {
            title: "Destination Details",
            description: "Access important information about a selected destination.",
          },
          {
            title: "Experience",
            description: "Discover activities, attractions, culture, food, and other things to do.",
          },
          {
            title: "Clear Navigation",
            description: "Keep important sections easy to access.",
          },
          {
            title: "Strong CTAs",
            description: "Guide users toward exploring, planning, or taking the next step.",
          },
        ],
      },
      {
        _key: "voyvista-learned",
        _type: "bulletListSection",
        heading: "What I Learned",
        headingVariant: "neutral",
        textSize: "compact",
        intro:
          "Working on VoyVista helped me understand that good travel products are not only about making screens visually attractive, the experience needs to balance inspiration with information.",
        listLead: "I also learned the importance of:",
        items: [
          "Designing around real users needs",
          "Creating clear information architecture",
          "Using visual hierarchy",
          "Collaborating within a two person design team",
          "Building reusable components",
          "Turning research insights into design decisions",
        ],
      },
    ],
    closingNote:
      'VoyVista is designed to make travel discovery feel less overwhelming and more inspiring. Helping travelers move from “Where should I go?” to “I’m ready to explore.”',
  },
  {
    _id: "project-elisha-global-logistic",
    title: "ELISHA GLOBAL LOGISTICS",
    slug: "elisha-global-logistic",
    subtitle: "RELIABLE PICKUP & DELIVERY",
    summary:
      "A logistics management web application designed to help businesses track and manage the movement of documents, raw food items, and other goods from dispatch to delivery.",
    accentColor: "#00518A",
    cardImageUrl: "/assets/portfolio/elisha-mockup.png",
    heroImageUrl: "/assets/case-studies/elisha/hero.png",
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
          "Elisha Global Logistics is a logistics management web application designed to simplify the movement of documents, raw food items, and other goods within Lagos, Nigeria. The platform provides businesses and individuals with an efficient way to schedule deliveries, manage dispatch operations, monitor delivery progress, and coordinate with dispatch riders. The goal is to create a seamless logistics experience that improves communication, reduces delivery delays, and enhances operational efficiency.",
        ],
        emphasisParagraph:
          "As part of a three-designer team, I led the UX research, structured the design process, defined the user experience, and ensured the platform met the needs of businesses and individuals managing local deliveries within Lagos, Nigeria.",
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
        audiences: ["Small and Medium Businesses", "Individuals", "Dispatch Riders"],
      },
      {
        _key: "elisha-research",
        _type: "bulletListSection",
        heading: "User Research",
        intro:
          "The user research phase focused on understanding how individuals and businesses in Lagos manage local deliveries, the difficulties they encounter, and the features they expect from a logistics management platform.",
        items: [
          "How do you currently arrange local deliveries within Lagos?",
          "What challenges do you experience when booking delivery services?",
          "How do you track active orders?",
          "What factors influence your trust in a logistics service?",
          "What features would make order & delivery management easier?",
        ],
      },
      {
        _key: "elisha-findings",
        _type: "bulletListSection",
        heading: "Research Findings",
        items: [
          "Users want to know where their goods are and when they are likely to arrive.",
          "Users often need to contact dispatch riders directly to obtain delivery information.",
          "Managing multiple deliveries manually can be stressful for businesses.",
          "Unpredictable travel times within Lagos affect delivery expectations.",
        ],
      },
      {
        _key: "elisha-tools",
        _type: "toolsBannerSection",
        heading: "Tools",
        headingVariant: "custom",
        customHeadingColor: "#F14926",
        tools: [{ name: "Figma" }, { name: "Google Forms" }],
      },
      {
        _key: "elisha-process",
        _type: "designProcessSection",
        heading: "Design Process",
        headingVariant: "accent",
        steps: ["Empathize", "Define", "Ideate", "Prototype", "Test"],
      },
      {
        _key: "elisha-wireframes",
        _type: "visualGallerySection",
        heading: "Wireframes",
        layout: "grid-2",
        images: [
          { imageUrl: "/assets/case-studies/elisha/wireframe-1.png", width: 542, height: 504 },
          { imageUrl: "/assets/case-studies/elisha/wireframe-2.png", width: 576, height: 481 },
          { imageUrl: "/assets/case-studies/elisha/wireframe-3.png", width: 511, height: 427 },
          { imageUrl: "/assets/case-studies/elisha/wireframe-4.png", width: 587, height: 490 },
          { imageUrl: "/assets/case-studies/elisha/wireframe-5.png", width: 520, height: 370, verticalAlign: "center" },
          { imageUrl: "/assets/case-studies/elisha/wireframe-6.png", width: 594, height: 553 },
        ],
      },
      {
        _key: "elisha-features",
        _type: "featureShowcaseSection",
        heading: "Key Features",
        layout: "right",
        titleColorVariant: "muted-80",
        descriptionColorVariant: "muted-70",
        features: [
          {
            title: "Logistics Dashboard",
            description:
              "A centralised dashboard that provides an overview of delivery activities, pending requests, completed deliveries, and dispatch operations.",
            imageUrl: "/assets/case-studies/elisha/feature-dashboard.png",
          },
          {
            title: "Delivery Booking",
            description:
              "Users can easily schedule deliveries by providing pickup locations, recipient details, item descriptions, and delivery instructions.",
            imageUrl: "/assets/case-studies/elisha/feature-booking.png",
          },
          {
            title: "Real Time Delivery Tracking",
            description:
              "Users can monitor delivery progress and stay informed about the movement of their goods from pickup to destination.",
            imageUrl: "/assets/case-studies/elisha/feature-tracking.png",
          },
          {
            title: "Delivery History",
            description:
              "Provides a record of completed and previous deliveries for easy reference and record keeping.",
            imageUrl: "/assets/case-studies/elisha/feature-history.png",
          },
          {
            title: "Notifications and Alerts",
            description:
              "Keeps users informed about delivery confirmations, rider assignments, and important delivery updates.",
            imageUrl: "/assets/case-studies/elisha/feature-notifications.png",
          },
          {
            title: "Dispatch Rider Management",
            description:
              "Enables administrators to assign deliveries to dispatch riders, manage rider availability, and monitor delivery assignments.",
            imageUrl: "/assets/case-studies/elisha/feature-riders.png",
          },
          {
            title: "Delivery Reports and Analytics",
            description:
              "Offers insights into delivery activities, completed requests, and operational performance to support business decisions.",
            imageUrl: "/assets/case-studies/elisha/feature-reports.png",
          },
        ],
      },
    ],
    closingNote:
      "Working on the Elisha Global Logistics web application was a valuable opportunity to create a practical solution to everyday logistics challenges. As the design lead, I focused on designing a user-friendly platform that simplifies the movement of documents, raw food items, and other goods within Lagos, Nigeria. Through research, planning, and design, I aimed to improve tracking, communication, and delivery management. This project strengthened my understanding of how thoughtful design can solve real world problems and create a better experience for both businesses and customers."  
  },
  {
    _id: "project-class-sync",
    title: "CLASS-SYNC",
    slug: "class-sync",
    subtitle: "Sync your academic and social life.",
    summary:
      "Class-Sync is a mobile app designed to help university students seamlessly manage their academic and social lives in one platform. By combining a smart academic planner, social event organizer, Class-Sync empowers students to stay on top of their coursework while remaining socially engaged and mentally balanced.",
    accentColor: "#00555A",
    cardImageUrl: "/assets/portfolio/class-sync-mockup.png",
    heroImageUrl: "/assets/case-studies/class-sync/hero.png",
    imagePosition: "right",
    order: 3,
    sections: [
      {
        _key: "class-sync-problem",
        _type: "richTextSection",
        heading: "Problem Statement",
        maxWidth: 871,
        paragraphs: [
          "Students at universities frequently find it difficult to strike a healthy balance between their social and academic obligations. Stress, burnout, and ineffective time management are commonly caused by the demands of courses, deadlines, and tests. At the same time, maintaining social life and getting involved in college life are crucial for personal development and emotional health.",
        ],
      },
      {
        _key: "class-sync-solution",
        _type: "richTextSection",
        heading: "Possible Solution",
        blockAlign: "right",
        headingAlign: "right",
        maxWidth: 747,
        paragraphs: [
          "Class-Sync is a mobile app designed to help university students seamlessly manage their academic and social lives in one platform. By combining a smart academic planner, social event organizer, Class-Sync empowers students to stay on top of their coursework while remaining socially engaged and mentally balanced.",
        ],
      },
      {
        _key: "class-sync-initiative",
        _type: "initiativeBannerSection",
        heading: "About Our Initiative.",
        watermarkHeading: "About Our Initiative.",
        body: "Class-Sync is a user-centric platform that assists-- College students manage their academic and social life in an app.",
        imageUrl: "/assets/case-studies/class-sync/initiative-hand.png",
        fullWidth: true,
      },
      {
        _key: "class-sync-goals",
        _type: "richTextSection",
        heading: "Goals",
        maxWidth: 709,
        paragraphs: [
          "Class-Sync aims to assist college students to integrates class scheduling, task management, social event planning, to help college students efficiently manage their academic obligations, maintain social connections, and preserve their personal wellbeing.",
        ],
        sideListTitle: "Responsibility",
        sideListItems: ["UX Research", "UI Design"],
      },
      {
        _key: "class-sync-tools",
        _type: "toolsBannerSection",
        heading: "Tools",
        headingVariant: "accent",
        tools: [{ name: "Figma" }, { name: "Google Forms" }],
      },
      {
        _key: "class-sync-optimal-time",
        _type: "milestoneCardsSection",
        headingPrefix: "Optimal",
        headingAccent: "Time",
        cards: [
          { _key: "time-research", duration: "1 Week", label: "Research" },
          { _key: "time-ui", duration: "1 Week", label: "Ui Design" },
          { _key: "time-proto", duration: "1 Week", label: "Prototype" },
        ],
      },
      {
        _key: "class-sync-research",
        _type: "bulletListSection",
        heading: "User Research",
        introMaxWidth: 813,
        intro:
          "Most college students finds it hard to strike a balance between academics and social life which has affected their emotional health.\nOur user research was focused on meeting user needs and also generating trust.",
        chartItems: [
          {
            _key: "q1",
            question: "How do you typically organize your academic schedule and deadlines?",
            chartImageUrl: "/assets/case-studies/class-sync/research-1.png",
          },
          {
            _key: "q2",
            question: "How do you currently stay informed about social events or hangout?",
            chartImageUrl: "/assets/case-studies/class-sync/research-2.png",
          },
          {
            _key: "q3",
            question: "What tools or apps do you currently use to manage your classes and assignments?",
            chartImageUrl: "/assets/case-studies/class-sync/research-3.png",
          },
          {
            _key: "q4",
            question: "Have you ever missed a deadline or class due to poor organization?",
            chartImageUrl: "/assets/case-studies/class-sync/research-4.png",
          },
          {
            _key: "q5",
            question: "Do you find it difficult to balance your social life with academic commitments?",
            chartImageUrl: "/assets/case-studies/class-sync/research-5.png",
          },
          {
            _key: "q6",
            question: "How often do you attend events, join clubs, or hang out during the school year?",
            chartImageUrl: "/assets/case-studies/class-sync/research-6.png",
          },
          {
            _key: "q7",
            question: "What mobile apps do you use most frequently during the school year?",
            chartImageUrl: "/assets/case-studies/class-sync/research-7.png",
          },
          {
            _key: "q8",
            question: "Have you ever used a student planner app?",
            chartImageUrl: "/assets/case-studies/class-sync/research-8.png",
          },
          {
            _key: "q9",
            question: "If there was one app to help with school and social life, what would you want it to do?",
            chartImageUrl: "/assets/case-studies/class-sync/research-9.png",
          },
          {
            _key: "q10",
            question: "What do you think about the idea combining academic planning, and event discovery in one app?",
            chartImageUrl: "/assets/case-studies/class-sync/research-10.png",
          },
        ],
      },
      {
        _key: "class-sync-process",
        _type: "designProcessSection",
        heading: "Design Process",
        headingVariant: "accent",
        steps: ["Empathize", "Define", "Ideate", "Prototype", "Test"],
      },
      {
        _key: "class-sync-empathy-map",
        _type: "visualGallerySection",
        heading: "Empathy Map",
        layout: "single",
        noShadow: true,
        relaxedSpacing: true,
        images: [
          {
            imageUrl: "/assets/case-studies/class-sync/empathy-map.png",
            width: 1024,
            height: 673,
          },
        ],
      },
      {
        _key: "class-sync-personas",
        _type: "visualGallerySection",
        heading: "User Personas",
        intro: "The user persona was designed to understand our users better.",
        layout: "single",
        noShadow: true,
        relaxedSpacing: true,
        images: [
          {
            imageUrl: "/assets/case-studies/class-sync/persona-1.png",
            width: 1336,
            height: 950,
          },
          {
            imageUrl: "/assets/case-studies/class-sync/persona-2.png",
            width: 1366,
            height: 971,
          },
          {
            imageUrl: "/assets/case-studies/class-sync/persona-3.png",
            width: 1366,
            height: 971,
          },
        ],
      },
      {
        _key: "class-sync-journey-map",
        _type: "visualGallerySection",
        heading: "User Journey Map",
        layout: "single",
        noShadow: true,
        relaxedSpacing: true,
        images: [
          {
            imageUrl: "/assets/case-studies/class-sync/journey-map.png",
            width: 2158,
            height: 1648,
          },
        ],
      },
      {
        _key: "class-sync-mood-board",
        _type: "visualGallerySection",
        heading: "Mood Board",
        layout: "single",
        noShadow: true,
        relaxedSpacing: true,
        images: [
          {
            imageUrl: "/assets/case-studies/class-sync/mood-board.png",
            width: 2578,
            height: 5676,
          },
        ],
      },
      {
        _key: "class-sync-wireframes",
        _type: "visualGallerySection",
        heading: "Wireframes",
        layout: "single",
        noShadow: true,
        relaxedSpacing: true,
        images: [
          {
            imageUrl: "/assets/case-studies/class-sync/wireframes.png",
            width: 2160,
            height: 2160,
          },
        ],
      },
      {
        _key: "class-sync-features",
        _type: "featureShowcaseSection",
        heading: "Key Features",
        layout: "alternating",
        mockupSize: "portrait",
        featureGap: "relaxed",
        descriptionWeight: "semibold",
        fontFamily: "system",
        titleColorVariant: "custom",
        customTitleColor: "#322C2B",
        descriptionColorVariant: "custom",
        customDescriptionColor: "#322C2B",
        features: [
          {
            _key: "feat-confession",
            title: "Anonymous Confession",
            description: "Users get to share anonymous confessions about school issues, love life, meme.",
            imageUrl: "/assets/case-studies/class-sync/feature-confession.png",
            textVerticalAlign: "top",
            textMaxWidth: 520,
          },
          {
            _key: "feat-market",
            title: "Campus Market",
            description: "Users get to buy & sell items within school communities.",
            imageUrl: "/assets/case-studies/class-sync/feature-market.png",
            wideMockup: true,
            textMaxWidth: 388,
          },
          {
            _key: "feat-events",
            title: "Event Hub",
            description: "Discover upcoming events, and get a reminder.",
            imageUrl: "/assets/case-studies/class-sync/feature-events.png",
            textVerticalAlign: "top",
            textMaxWidth: 420,
          },
          {
            _key: "feat-timetable",
            title: "Time Table/Reminder",
            description: "Get reminder about classes before time and also important details like assignment submissions.",
            imageUrl: "/assets/case-studies/class-sync/feature-timetable.png",
            textMaxWidth: 460,
          },
          {
            _key: "feat-emergency",
            title: "Emergency Contact Section",
            description: "Quick access to securities, health workers, firefighters during an emergency around the campus.",
            imageUrl: "/assets/case-studies/class-sync/feature-emergency.png",
            textMaxWidth: 480,
          },
          {
            _key: "feat-study-group",
            title: "Study Group",
            description: "Connect with students from same study groups, schedule meetings with them, ask academic related questions and get answers.",
            imageUrl: "/assets/case-studies/class-sync/feature-study-group.png",
            textMaxWidth: 480,
          },
        ],
      },
      {
        _key: "class-sync-ia",
        _type: "visualGallerySection",
        heading: "Information Architecture",
        headingVariant: "neutral",
        fullWidth: true,
        noShadow: true,
        layout: "single",
        images: [
          {
            imageUrl: "/assets/case-studies/class-sync/ia.png",
            width: 2654,
            height: 1410,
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
    subtitle: "CRAVE. TAP. EAT",
    summary:
      "A mobile food app that helps users discover local restaurants, order their favorite meals, and track deliveries in real time.",
    accentColor: "#F14926",
    cardImageUrl: "/assets/portfolio/foodie-fi-mockup.png",
    heroImageUrl: "/assets/case-studies/foodie-fi/hero.png",
    imagePosition: "left",
    order: 4,
    sections: [
      {
        _key: "foodie-problem",
        _type: "richTextSection",
        heading: "Problem Statement",
        paragraphs: [
          "Finding and ordering meals from local restaurants can be a frustrating and time-consuming experience for users. They often struggle to discover nearby restaurants, compare meal options, and place orders conveniently. Additionally, the lack of accurate delivery updates creates uncertainty about when their food will arrive. These challenges can lead to poor user experiences, delayed orders, and difficulty accessing preferred meals.",
        ],
      },
      {
        _key: "foodie-solution",
        _type: "richTextSection",
        heading: "Possible Solution",
        paragraphs: [
          "The mobile food app provides a convenient, user-friendly platform that connects users with local restaurants and their favorite meals. It enables users to discover nearby restaurants, explore menus, compare food options, and place orders seamlessly. With real-time delivery tracking and order status updates, users can monitor their deliveries and know when to expect their meals. The app aims to make food discovery, ordering, and delivery faster, easier, and more reliable.",
        ],
      },
      {
        _key: "foodie-initiative",
        _type: "visualGallerySection",
        heading: "",
        noShadow: true,
        layout: "single",
        images: [
          {
            imageUrl: "/assets/case-studies/foodie-fi/initiative.png",
            width: 1232,
            height: 711,
          },
        ],
      },
      {
        _key: "foodie-goals",
        _type: "richTextSection",
        heading: "Goals",
        paragraphs: [
          "The goal of the mobile food app is to simplify food discovery, ordering, and delivery while creating a seamless and satisfying user experience",
        ],
      },
      {
        _key: "foodie-tools",
        _type: "toolsBannerSection",
        heading: "Tools",
        headingVariant: "accent",
        tools: [{ name: "Figma" }, { name: "Google Forms" }],
      },
      {
        _key: "foodie-research",
        _type: "bulletListSection",
        heading: "User Research",
        intro:
          "The user research phase focused on understanding how people discover local restaurants, order meals online, and track food deliveries.\nThe objective was to identify users' pain points, expectations, and behaviors to design a convenient and reliable food ordering experience.",
        items: [
          "How do you currently discover local restaurants?",
          "What challenges do you experience when ordering food online?",
          "What factors influence your choice of restaurant?",
          "How important is real-time delivery tracking to you?",
          "What would make you trust a food delivery app?",
          "What features would improve your food-ordering experience?",
        ],
      },
      {
        _key: "foodie-findings",
        _type: "bulletListSection",
        heading: "Research Findings",
        items: [
          "Users want a faster and more convenient way to discover nearby restaurants.",
          "Unclear delivery times create frustration and uncertainty.",
          "Food images, reviews, prices, and ratings influence ordering decisions.",
          "Users want transparent order updates from checkout to delivery.",
          "Simple navigation and easy search make food ordering more enjoyable.",
        ],
        calloutTitle: "Research takeaway",
        calloutBody:
          "Users need a food-ordering experience that is convenient, transparent, and reliable. Foodie-Fi should prioritize restaurant discovery, clear food information, streamlined checkout, and real-time delivery tracking.",
      },
      {
        _key: "foodie-process",
        _type: "designProcessSection",
        heading: "Design Process",
        headingVariant: "accent",
        steps: ["Empathize", "Define", "Ideate", "Prototype", "Test"],
      },
      {
        _key: "foodie-wireframes",
        _type: "visualGallerySection",
        heading: "Wireframes",
        noShadow: true,
        layout: "single",
        images: [
          {
            imageUrl: "/assets/case-studies/foodie-fi/wireframes.png",
            width: 1080,
            height: 1080,
            maxWidth: 1080,
          },
        ],
      },
      {
        _key: "foodie-features",
        _type: "featureShowcaseSection",
        heading: "Key Features",
        layout: "right",
        mockupSize: "portrait",
        titleColorVariant: "muted-80",
        descriptionColorVariant: "muted-70",
        features: [
          {
            _key: "foodie-feat-filter",
            title: "Filter Page",
            description:
              "Users get to filter meals based on their preferred cuisine, price range, dietary needs, and food preferences.",
            imageUrl: "/assets/case-studies/foodie-fi/feature-filter.png",
            textVerticalAlign: "top",
            textMaxWidth: 715,
            framedMockup: true,
            frameColor: "#F14926",
            tiltDeg: 4.16,
          },
          {
            _key: "foodie-feat-categories",
            title: "Food Categories",
            description:
              "Users get to explore different food categories, including local dishes, international cuisines, healthy meals, and dietary options, to find meals that suit their preferences.",
            imageUrl: "/assets/case-studies/foodie-fi/feature-categories.png",
            textVerticalAlign: "top",
            textMaxWidth: 632,
            framedMockup: true,
            frameColor: "#F14926",
            tiltDeg: 2.04,
          },
          {
            _key: "foodie-feat-restaurants",
            title: "Restaurant Listing",
            description:
              "Users get to explore restaurants, discover nearby dining options, view ratings, check availability, check reviews, and browse menus to find their preferred meals.",
            imageUrl: "/assets/case-studies/foodie-fi/feature-restaurants.png",
            textVerticalAlign: "top",
            textMaxWidth: 626,
            titleColorVariant: "default",
            framedMockup: true,
            frameColor: "#F14926",
            tiltDeg: 4.95,
          },
          {
            _key: "foodie-feat-track",
            title: "Track Order",
            description:
              "Users get to track their food orders in real time, monitor delivery progress, view estimated arrival times, and contact their delivery rider for updates.",
            imageUrl: "/assets/case-studies/foodie-fi/feature-track-order.png",
            textVerticalAlign: "top",
            textMaxWidth: 598,
            titleColorVariant: "default",
            framedMockup: true,
            frameColor: "#F14926",
            tiltDeg: 6.91,
          },
          {
            _key: "foodie-feat-cart",
            title: "Add to Cart",
            description:
              "Users get to customize their meals, select quantity, add extra toppings or ingredients, view the total price, and add their preferred meals to the cart before checkout.",
            imageUrl: "/assets/case-studies/foodie-fi/feature-add-to-cart.png",
            textVerticalAlign: "top",
            textMaxWidth: 553,
            titleColorVariant: "default",
            framedMockup: true,
            frameColor: "#F14926",
            tiltDeg: 7.51,
          },
        ],
      },
      {
        _key: "foodie-flow",
        _type: "visualGallerySection",
        heading: "User Flow Chart",
        headingVariant: "neutral",
        fullWidth: true,
        noShadow: true,
        layout: "single",
        images: [
          {
            imageUrl: "/assets/case-studies/foodie-fi/user-flow.png",
            width: 1440,
            height: 1935,
          },
        ],
      },
    ],
  },
];

export function getFallbackProjectBySlug(slug: string): SanityProject | null {
  return FALLBACK_PROJECTS.find((p) => p.slug === slug) ?? null;
}
