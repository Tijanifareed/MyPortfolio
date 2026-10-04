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



export const HERO_CONTENT = `Full-Stack Engineer who turns ideas into production products across fintech, e-commerce, logistics, mobile, and AI. I work across backend, frontend, and cross-platform mobile, with a strong focus on building reliable APIs, AI-powered features, and end-to-end products. I’ve worked in teams, led sprints, and built products from zero to live users, including HireJourney, an AI career platform with 40+ APIs, LLM integrations, a Chrome extension, and dual payment infrastructure. I also build AI agents and production AI systems that orchestrate multiple LLMs such as Claude, GPT, and Gemini for real-world tasks including resume analysis, job-fit evaluation, and trading-signal analysis. I use AI throughout my development workflow to research, implement, debug, and iterate faster while still understanding, testing, and taking ownership of what I ship. 18, based in Lagos, and open to remote roles and relocation worldwide.`;
export const ABOUT_TEXT = `I started writing code at 15 and began freelancing for clients in the UK before I had my first formal engineering role. Since then, I’ve worked across fintech, healthcare, e-commerce, logistics, mobile, and AI, building both as part of teams and independently.

The project I’m most proud of is HireJourney, an AI career platform I built and operate from scratch. I own the entire product as a solo engineer, from the React frontend and 40+ production APIs to the AI systems, payments, Chrome extension, and infrastructure. It has processed 1,000+ resumes and generated 1,500+ ATS reports. I also built Aria, a personalized AI career agent that combines a user’s resume, job-fit results, interview history, applications, and ongoing activity to provide guidance that becomes more relevant over time. Beyond the core platform, I built a Chrome extension that connects job listings from 5+ job boards to the analysis workflow and dual payment infrastructure for local and international users.

I’ve also built AI agents, mobile applications, e-commerce platforms, and backend systems for real-world use cases. I use AI throughout my development workflow to research, implement, debug, and iterate faster while still understanding, testing, and taking ownership of what I ship. Whether I’m working in a team or building independently, I care about taking an idea all the way to something real that people can use.
`;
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
