import type { IProject } from "../Interface/IProject";
const gitUrl = "https://github.com/Jessemwangi";

export const projects: IProject[] = [
  {
    id: 7,
    name: "MedTale UK",
    category: "featured",
    status: "ongoing",
    period: "Aug 2025 – Present",
    role: "Technical Lead – DevOps, Security & Validation (part-time contract)",
    description:
      "Technical lead for the DevOps, security and validation work on a UK medical IoT platform. Moved it from Heroku to a Docker Compose stack on Hetzner with automated releases, and prepared the security gap assessment and validation documentation.",
    challenge:
      "Take a medical IoT platform built by an external development team from a basic Heroku deployment to a repeatable, documented production setup, and prepare the security and validation documentation.",
    contributions: [
      "Migrated the Java/Spring Boot API, PHP/Swoole device server, MariaDB, Redis and RabbitMQ to Docker Compose on Hetzner.",
      "Automated releases with GitHub Actions; added health checks, restart policies, resource limits and non-root containers.",
      "Prepared a UK security and data-protection gap assessment and keep the findings log, closing items only once fixes are verified.",
      "Prepared the validation documentation and review the vendor's OQ/PQ.",
      "Coordinate fixes and releases with the external team across time zones.",
    ],
    note: "Assessment, validation and admin-dashboard work is in progress.",
    stack: ["Docker", "GitHub Actions", "Java / Spring Boot", "RabbitMQ", "Hetzner"],
    image: "/assets/MedTale_500px-01.png",
    imageFit: "contain",
    liveSiteUrl: "https://med-tale.com/",
  },
  {
    id: 6,
    name: "TechSynergy",
    category: "featured",
    status: "live",
    period: "Jun 2023 – Present",
    role: "Founder & CTO",
    description:
      "A talent marketplace connecting businesses with African developers and designers, and a delivery team that builds client web applications. I lead the team and the architecture, and build the back end and front ends.",
    challenge:
      "Connect businesses with African developers and designers, and deliver client web applications from one small cross-functional team.",
    contributions: [
      "Lead a small team of developers and a designer, from requirements and technical specifications to deployment.",
      "Architected and built the platform back end with LinkedIn sign-in, TOTP two-factor authentication, sessions and role-based access.",
      "Co-developed the payment service: Flutterwave payments and webhooks, ledger entries, Redis rate limiting and BullMQ jobs.",
      "Set the team's engineering practice: Git workflow, code review, Jest/Supertest tests and Husky pre-commit checks.",
    ],
    stack: ["Node.js", "TypeScript", "Strapi", "PostgreSQL", "React / Next.js"],
    image: "/assets/techsynergy_wide.jpg",
    liveSiteUrl: "https://techsynergy.io",
  },
  {
    id: 8,
    name: "PaxVal",
    category: "featured",
    status: "ongoing",
    period: "Sep 2026 – Present",
    role: "Founder & researcher (self-funded)",
    description:
      "Self-funded R&D on a passenger-level cash-risk layer for existing CT/X-ray baggage screening. A reproducible Python simulation tests four pre-registered hypotheses; two were confirmed and two rejected, and the negative results are reported.",
    challenge:
      "Test whether banknotes in baggage can be told apart from similar materials using the measurements CT/X-ray screening already produces, relevant to EU cash-declaration controls (Regulation (EU) 2018/1672).",
    contributions: [
      "Built a reproducible, physics-based simulation in Python (NumPy, SciPy, Matplotlib, xraydb) with automated tests.",
      "Pre-registered four hypotheses before running them: H1 and H3 confirmed, H2 and H4 rejected.",
      "Separation is AUC ≥ 0.99 against eight simulated material classes, except one narrow band of metallic-ink loading (AUC 0.56).",
      "Footprint matching closes that gap in simulation, at 99.6% detection with ≤ 0.1% false alarms.",
    ],
    note: "Simulation only, conditional TRL 3, and the study is ongoing. It has not been validated on a real scanner, and the metallic-ink loading and bulk densities are assumptions.",
    figures: [
      {
        src: "/assets/paxval-blind-band.png",
        alt: "Chart of separation reliability against metallic ink loading, with a narrow blind band where reliability drops below the pass threshold",
        caption: "Where the method fails: reliability drops inside a narrow metallic-ink band.",
      },
      {
        src: "/assets/paxval-plain-map.png",
        alt: "Map of simulated materials by composition and packing density, with money in its own region",
        caption: "In simulation, money sits in its own region: tightly packed but chemically light.",
      },
    ],
    stack: ["Python", "NumPy / SciPy", "Matplotlib", "xraydb", "pytest"],
    image: "/assets/paxval-blind-band.png",
  },
  {
    id: 3,
    name: "Ujuzi STEMEX",
    category: "featured",
    status: "live",
    role: "Full-stack developer (built every component)",
    description:
      "A STEM-education platform built around design thinking and hands-on learning kits: a guardian app for subscriptions and students, a learner app for courses and device documentation, an admin dashboard and a Strapi back end. Also runs as a Tanzania branch site.",
    challenge:
      "Give a STEM-education business one system for guardians, learners and administrators, in more than one country.",
    contributions: [
      "Built the whole platform myself: the guardian, learner and admin front ends in React and TypeScript.",
      "Built the Strapi and PostgreSQL back end that serves all three apps.",
      "Delivered the Tanzania branch website alongside the main site.",
    ],
    stack: ["React", "TypeScript", "Vite", "Strapi", "PostgreSQL"],
    image: "/assets/ujuzi_wide.jpg",
    liveSiteUrl: "https://ujuzi.io",
    learnerUrl: "https://learn.ujuzi.io/",
    adminUrl: "https://admin.ujuzi.io/",
    backendUrl: "https://api.ujuzi.io/",
    extraLinks: [{ label: "Tanzania site", url: "https://tz.ujuzi.io/" }],
    sourceCode: {
      guardian: `${gitUrl}/UjuziSchool`,
      learner: `${gitUrl}/ujuziLearn`,
      backend: `${gitUrl}/ujuziapi`,
    },
  },
  {
    id: 1,
    name: "Hillrock Resource",
    category: "featured",
    status: "paused",
    period: "Oct 2024 – Aug 2026",
    role: "Full-stack developer (remote)",
    description:
      "An HR consulting platform for a Kenya-based company, with a public website and an admin dashboard that includes job posting. A remote engagement, currently paused by the client for financial reasons.",
    challenge:
      "Give a Kenya-based HR consulting firm a public website and an admin dashboard to publish and manage job posts.",
    contributions: [
      "Built the public site and the admin dashboard with Next.js and TypeScript.",
      "Used MongoDB for data and Cloudinary for media.",
    ],
    stack: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS", "Cloudinary"],
    image: "/assets/hillrock_wide.png",
    liveSiteUrl: "https://www.hillrockresource.co.ke",
    sourceCodeUrl: `${gitUrl}/hillRock`,
  },
  {
    id: 2,
    name: "County Jobs & Recruitment Portal",
    category: "featured",
    status: "live",
    period: "2017 – Dec 2022",
    role: "System Developer / Section Head, County Government of Uasin Gishu",
    description:
      "The county government's online jobs and recruitment portal, which I designed, built, tested and documented end to end, then supported until 2022.",
    challenge:
      "Give a county government one online system for publishing jobs, receiving applications and running recruitment.",
    contributions: [
      "Designed, built, tested and documented the portal in C#/VB.NET with ASP.NET, Entity Framework and SQL Server.",
      "Put the core logic in SQL Server stored procedures, views, functions and triggers.",
    ],
    stack: ["C#", "VB.NET", "ASP.NET", "Entity Framework", "SQL Server"],
    image: "/assets/jobs.jpg",
    liveSiteUrl: "https://jobs.uasingishu.go.ke/",
  },
  {
    id: 9,
    name: "Unelma Pay",
    category: "featured",
    status: "live",
    period: "Jan 2023 – Dec 2025",
    role: "Intern, then freelance full-stack developer, Unelma Platforms",
    description:
      "A digital-wallet and bill-payment platform for Unelma Platforms. I designed the database and APIs as an intern, then built front-end features as a freelancer.",
    challenge:
      "Let users hold a wallet, pay bills and manage their account from one web platform.",
    contributions: [
      "Designed the database and APIs as an intern (Jan – Apr 2023).",
      "Built front-end features in React, Vite, TypeScript and MUI as a freelancer, including PDF generation with jsPDF.",
    ],
    stack: ["React", "Vite", "TypeScript", "MUI", "jsPDF"],
    image: "/assets/unelma-pay.jpg",
    liveSiteUrl: "https://unelmapay.com.np/login",
  },
  {
    id: 10,
    name: "Recipe Sharing App (TasteIT)",
    category: "earlier",
    description:
      "Google sign-in, recipe sharing, ratings and comments. No custom back end: React talks to Firestore directly through the SDK, and access is enforced with Firestore Security Rules.",
    stack: ["React", "Firebase Auth", "Firestore", "Security Rules", "MUI"],
    image: "/assets/recipe.jpg",
    liveSiteUrl: "https://taste-it.vercel.app/",
    sourceCodeUrl: `${gitUrl}/TasteIT`,
  },
  {
    id: 4,
    name: "BeInformed",
    category: "earlier",
    description:
      "A news platform for publishing articles across categories, with user authentication, content editing and image uploads.",
    stack: ["React", "Node.js", "Express", "MongoDB", "REST API"],
    image: "/assets/beinformed.jpg",
    liveSiteUrl: "https://beinformed.onrender.com/",
    sourceCodeUrl: `${gitUrl}/beinformed`,
  },
  {
    id: 5,
    name: "Bookmark API",
    category: "earlier",
    description:
      "A C#/.NET API for managing bookmarks and categories, using the repository pattern and an in-memory database.",
    stack: ["C#", ".NET", "REST API", "Entity Framework", "Swagger"],
    image: "/assets/endpoints.jpg",
    sourceCodeUrl: `${gitUrl}/Bookmark`,
  },
  {
    id: 11,
    name: "Task Manager",
    category: "earlier",
    description:
      "A small agile project-management MVP with backlog, ongoing and completed columns; tasks move between them by drag and drop or controls.",
    stack: ["React", "TypeScript", "MUI", "react-beautiful-dnd"],
    image: "/assets/projectmanager.jpg",
    liveSiteUrl: "https://projectmanger.onrender.com/",
    sourceCodeUrl: `${gitUrl}/ProjectManager`,
  },
];
