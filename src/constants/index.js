import project1 from "../assets/projects/project-1.png";
import project2 from "../assets/projects/project-2.png";
import project3 from "../assets/projects/project-3.jpg";
import project4 from "../assets/projects/project-4.png";
import project5 from "../assets/projects/project-5.png"
import project6 from "../assets/projects/project-6.png"
import project7 from "../assets/projects/project-7.png"
import project8 from "../assets/projects/project-8.jpg"
import project9 from "../assets/projects/project-9.jpg"
import project10 from "../assets/projects/project-10.jpg"
import project11 from "../assets/projects/project-11.jpg"



export const HERO_CONTENT = `Full-Stack Software Engineer building production web apps, backend APIs, cross-platform mobile products, and applied AI systems across fintech, logistics, and e-commerce.`;

export const ABOUT_PARAGRAPHS = [
  `I started writing code at 15 and took on my first UK freelance clients before stepping into a formal engineering role. Since then, I've shipped production software across fintech, logistics, healthcare, e-commerce, and applied AI, both inside engineering teams and as a solo builder.`,
  `As the founder and solo engineer behind HireJourney, I designed and operate an AI career platform spanning a React frontend, 40+ FastAPI endpoints, dual local/international payments, a Chrome extension across 5+ job boards, and Aria, a personalized career agent. To date, it has processed 1,000+ resumes and generated 1,500+ ATS reports.`,
  `More recently, I engineered FlameTrack, an enterprise LPG distribution and fleet operations OS built with Java 21, Spring Boot, Next.js, and PostgreSQL, enforcing pessimistic locking, real-time SSE sync, geofenced attendance, and 5 role-scoped workspaces.`,
];

export const ABOUT_HIGHLIGHTS = [
  { value: "1,000+", label: "Resumes processed on HireJourney" },
  { value: "40+", label: "Production APIs shipped & operated" },
  { value: "5 Roles", label: "Real-time workspaces in FlameTrack" },
];

export const ABOUT_TEXT = ABOUT_PARAGRAPHS.join("\n\n");
export const EXPERIENCES = [
  {
    year: "August 2026 - Present",
    role: "Software Engineer",
    company: "Semicolon Labs",
    description: `Contributing to 3 production products, building and improving responsive Next.js interfaces within a shared pnpm monorepo. Translating Figma designs into production-ready React/Next.js components, integrating REST APIs, and working across multiple applications while maintaining existing functionality. Picked up new codebases and started contributing through GitHub pull requests and code reviews the same day I was given repository access.`,
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "TailwindCSS",
      "pnpm",
      "REST APIs",
      "GitHub",
      "Figma",
    ],
  },

  {
    year: "October 2025 - Present",
    role: "Founder & Solo Engineer",
    company: "HireJourney",
    description: `Built and operate an AI career platform from scratch, designing and shipping 40+ REST APIs with FastAPI, PostgreSQL, and Redis alongside the React frontend and Chrome extension. Architected Aria, a personalized AI career agent that combines resumes, job-fit analyses, interview history, applications, and career activity to provide personalized guidance over time. Built asynchronous LLM workflows with OpenRouter and multi-model routing, production authentication, dual payment infrastructure with Paystack and Lemon Squeezy, and a Chrome extension that connects job listings from 5+ job boards to the platform's AI analysis workflow. Deployed and maintained production services with Docker, Fly.io, Vercel, Cloudflare, and automated CI/CD.`,
    technologies: [
      "FastAPI",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "OpenRouter",
      "AI Agents",
      "LLM Orchestration",
      "Chrome Extension",
      "Paystack",
      "Lemon Squeezy",
      "Docker",
      "Fly.io",
      "Vercel",
      "Cloudflare",
      "CI/CD",
    ],
  },

  {
    year: "May 2025 - June 2025",
    role: "Backend Developer",
    company: "Meerge Africa",
    description: `Built and maintained 25+ REST APIs supporting logistics, orders, payments, and KYC workflows. Integrated Paystack with custom payment-failure handling and failover logic, reduced database query latency by 30% through indexing and Redis caching, and implemented email and SMS OTP authentication flows. Wrote Pytest and Postman tests and contributed to CI/CD workflows.`,
    technologies: [
      "Python",
      "FastAPI",
      "Django",
      "PostgreSQL",
      "Redis",
      "Paystack",
      "KYC",
      "REST APIs",
      "Pytest",
      "Postman",
      "CI/CD",
    ],
  },

  {
    year: "February 2025 - April 2025",
    role: "Mobile Developer",
    company: "3ribe",
    description: `Gained hands-on mobile development experience working on a Flutter-based application, building and improving mobile interfaces, integrating application functionality, and improving UI responsiveness and the overall user experience.`,
    technologies: [
      "Flutter",
      "Dart",
      "Firebase",
      "Riverpod",
      "Dio",
      "Agile Methodology",
      "Git",
    ],
  },

  {
    year: "February 2024 - February 2025",
    role: "Software Engineering Fellow",
    company: "Semicolon Africa",
    description: `Built backend systems and REST APIs for 4+ web and mobile applications as part of a cohort-based software engineering fellowship. Designed backend architectures, led sprint planning and code reviews, mentored students from junior cohorts on backend fundamentals and coding practices, and implemented automated testing pipelines that reduced regressions and improved system reliability.`,
    technologies: [
      "Backend Development",
      "REST APIs",
      "Python",
      "Databases",
      "Automated Testing",
      "Git",
      "Agile",
      "Code Review",
    ],
  },

  {
    year: "2023 - 2025",
    role: "Freelance Full-Stack Developer",
    company: "Independent Contracts",
    description: `Delivered end-to-end software solutions for international and local clients across e-commerce, fintech, and healthcare. Built booking platforms for UK-based beauty professionals and a creator portfolio platform, while also developing mobile products for fintech and healthcare clients. Built 15 screens and integrated 20+ APIs for an NDA-protected Flutter fintech loan application, implementing KYC and outbound payment workflows with Smile ID and Paystack, and built production-ready Flutter healthcare features from Figma designs with backend API integration.`,
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Flutter",
      "Dart",
      "Python",
      "REST APIs",
      "Paystack",
      "Smile ID",
      "Figma",
      "TailwindCSS",
    ],
  },
];


export const PROJECTS = [
  {
    title: "FlameTrack: LPG Distribution & Fleet Operations OS",
    tagline: "Every KG. Every Naira. Accounted for.",
    projectType: "Full-Stack Enterprise Operations & Logistics Web Application",
    image: null,
    liveDemo: "https://lpg-frontend.fly.dev",
    swaggerUrl: "https://lpg-distribution-api.fly.dev/swagger-ui/index.html#",
    demoNote: "Includes 1-click demo login for all 5 roles (no sign-up needed).",
    github: "",
    postman: "",
    description:
      "Multi-branch downstream LPG distribution management platform tracking gas inventory in kilograms (kg), revenue in Naira (₦), staff accountability, and three-wheeler (Keke) fleet deliveries in real time across bulk gas plants and retail outlets.",
    groupedTechnologies: [
      {
        category: "Frontend",
        items: ["Next.js 16.4.6", "React 19.3", "TypeScript 5", "Tailwind CSS 3.4"],
      },
      {
        category: "Backend",
        items: [
          "Java 21",
          "Spring Boot 4.1.2",
          "Spring Security",
          "Spring Data JPA / Hibernate",
          "Spring Validation",
          "Spring Boot Actuator",
          "Lombok",
        ],
      },
      {
        category: "Database & Storage",
        items: ["PostgreSQL (Neon)", "S3-compatible Storage (Neon Bucket)"],
      },
      {
        category: "Security & Real-Time",
        items: [
          "JWT (jjwt 0.12.6)",
          "Server-Sent Events (SSE)",
          "Springdoc OpenAPI / Swagger UI",
        ],
      },
      {
        category: "Testing & Infrastructure",
        items: ["JUnit 5", "Mockito", "Spring MockMvc", "Docker", "Fly.io"],
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Java 21",
      "Spring Boot",
      "Spring Security",
      "PostgreSQL",
      "SSE",
      "Docker",
      "Fly.io",
    ],
    caseStudy: {
      overview:
        "FlameTrack eliminates stock leakage, unverified deliveries, and fragmented spreadsheet tracking across bulk gas plants, internal retail outlets, and Keke delivery fleets by enforcing role-based approvals, photo-proof verification, GPS-geofenced staff clock-ins, atomic stock deductions, and an immutable audit vault.",
      roles: [
        {
          name: "Super Admin (Owner)",
          summary:
            "Network-wide KPIs, multi-tier pricing (Walk-In, Wholesale/External Trader, Internal Retail per kg), pending verification queues, multi-branch Plant/Retail/Keke GPS geofence management, instant App-Wide Access Revocation, and full Audit Vault filtering.",
        },
        {
          name: "Operations Manager",
          summary:
            "Operational KPIs, plant and retail oversight, staff onboarding & branch transfers, attendance tracking, issue resolution, and audit monitoring strictly scoped below Super Admin privileges.",
        },
        {
          name: "Plant Manager",
          summary:
            "Plant POS sales recording (Cash, POS, Bank Transfer, Credit/Partial), bulk tanker refill confirmation with photo proof, dispatching approved retail refills onto assigned Keke vehicles with exact weighed kg loaded, and geofenced shift clock-in/out.",
        },
        {
          name: "Retail Attendant",
          summary:
            "Retail consumer POS sales, live stock health monitoring (HEALTHY, REFILL_SOON, EMPTY), urgent refill requests with automatic soft-stock warnings, Keke delivery confirmation with image proof, and geofenced attendance.",
        },
        {
          name: "Keke Driver",
          summary:
            "Dedicated logistics dashboard showing assigned Keke vehicle and active trip stages (DISPATCHED → IN_TRANSIT → DELIVERED → COMPLETED) for pickup, retail drop-off, and plant return tracking.",
        },
      ],
      highlights: [
        {
          title: "Concurrency & Data Integrity",
          detail:
            "Pessimistic row locking (LockModeType.PESSIMISTIC_WRITE), atomic conditional stock decrements (decrementStockIfSufficient), and unique clientTransactionId keys prevent negative inventory and duplicate sales records.",
        },
        {
          title: "Fine-Grained Security Enforcement",
          detail:
            "Custom Spring Security AccessRevocationFilter plus tokenVersion checks let Super Admins instantly freeze any staff or Operations Manager account, allowing login only to view the lock reason while blocking all operational APIs and SSE streams (403 Forbidden).",
        },
        {
          title: "Real-Time Multi-Role Sync",
          detail:
            "Server-Sent Events (SSE) stream (/api/v1/events/stream) automatically syncs approvals, dispatches, sales, and status changes across open dashboards.",
        },
        {
          title: "Geofenced Attendance",
          detail:
            "Haversine distance checks against branch GPS coordinates (Africa/Lagos schedule & grace-minute evaluation) with monthly attendance calendar visualization.",
        },
      ],
      demoAccounts: [
        { role: "Super Admin (Owner)", email: "superadmin@flametrack.demo" },
        { role: "Operations Manager", email: "ops@flametrack.demo" },
        { role: "Plant Manager", email: "plant@flametrack.demo" },
        { role: "Retail Attendant", email: "retail@flametrack.demo" },
        { role: "Keke Driver", email: "driver@flametrack.demo" },
      ],
      demoPassword: "Demo@2026",
    },
  },
  {
    title: "Crypto Signal Bot",
    image: project10,
    github:"",
    postman:"",
    description:
      "An automated trading signal bot combining technical and fundamental analysis, pulling live market data and news, and delivering real-time signals through a Telegram bot.",
    technologies: ["Python", "FastAPI", "Pandas", "OpenRouter (Claude)", "Redis", "NeonDB", "Docker", "Fly.io"],
  },

  {
    title: "Trading Journal",
    image: project11,
    github:"https://my-trading-journal-hazel.vercel.app",
    postman:"",
    description:
      "A personal trading journal for logging trades and tracking performance stats over time.",
    technologies: ["TypeScript", "Drizzle ORM", "Supabase"],
  },
  {
    title: "Shoe Store E-Commerce Platform",
    image: project9,
    github:"https://lamore-shoes.vercel.app",
    postman:"",
    description:
      "A full-stack e-commerce platform for a shoe retailer, with a customer storefront and an admin dashboard for managing inventory, orders, and products.",
    technologies: ["NextJS", "TypeScript", "NeonDB", "Drizzle ORM", "Cloudinary", "Paystack"],
  },

  {
    title: "CommsBridge Mobile App",
    image: project1,
    github:"https://github.com/CommsBridge",
    postman:"https://documenter.getpostman.com/view/36978958/2sAYX8HLW5",
    description:
      "An assistive mobile app enhancing communication for the hearing impaired.",
    technologies: ["Flutter(Dart)", "Java(Spring-Boot)", "Python(FastAPI)", "MySQL", ],
  },
  {
    title: "Consumer Data Ingestion System",
    image: project8,
    github:"https://github.com/Tijanifareed/aktos-assignment.git",
    postman:"https://fareed-team-7973.postman.co/workspace/c6250aa7-94a0-49bf-8031-508196beb84e/collection/44846809-153e881b-cb50-4d91-a430-176933ea161e?action=share&source=copy-link&creator=44846809",
    description:
      "A robust full-stack Django application to ingest, manage, and query consumer data, featuring a scalable API with filtering and offset-based pagination for handling large datasets.",
    technologies: [ "Python, Django, PostgreSQL (Railway), Render, Postman, Git, Vercel"],
  },
  {
    title: "RealMart",
    image: project2,
    github:"https://github.com/RealMarts",
    postman:"",
    description:
      "A full-stack online marketplace for seamless buying and selling of handmade products.",
    technologies: ["Java(Spring-Boot)", "React", "TailwindCSS", "PostgreSQL"],
  },

  {
    title: "Treelink-Inspired Portfolio for Fabhands",
    image: project5,
    github:"https://fabhands-link.vercel.app/",
    postman:"",
    description:
      "Designed and developed a streamlined Link-in-bio site for a  freelance artist with booking and digital brochure.",
    technologies: ["React", "Vite", "TailwindCSS"],
  },
  
  {
    title: "Personal Portfolio Website",
    image: project3,
    github:"https://github.com/Tijanifareed/MyPortfolio.git",
    postman:"",
    description:
      "A personal portfolio website showcasing projects, skills, and contact information.",
    technologies: ["React", "Tailwind", "Framer-motion"],
  },
  {
    title: "Digital Library management system (Backend)",
    image: project4,
    github:"https://github.com/Tijanifareed/Library-Management-System.git",
    postman:"",
    description:
      "The Digital Library Management System automates core library functions. It manages book collections and member records, allowing users to borrow, return, and reserve books, while automatically generating fines for overdue items. Administrators have full control to update and manage all records.",
    technologies: ["Java(Spring-Boot)", "MySQL"],
  },

  {
    title: "Online Clothing Store",
    image: project6,
    github:"https://interwave-one.vercel.app/",
    postman:"",
    description:
      "Built A demo e-commerce website for a clothing brand",
    technologies: ["NextJS", "React", "TailwindCSS"],
  },

  {
    title: "Makeup Artist E-commerce Site",
    image: project7,
    github:"https://beautybytumi.vercel.app/",
    postman:"",
    description:
      "Built A demo website for a make-up Artist.",
    technologies: ["NextJS", "React", "TailwindCSS"],
  },

];

export const CONTACT = {
  address: "Sabo, Lagos, Nigeria",
  phoneNo: "+2348084562163",
  email: "fareedtijani2810@gmail.com",
};
