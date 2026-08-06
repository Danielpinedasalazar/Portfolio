import type { Project } from "@/lib/types";

/**
 * Ordered deliberately: the two projects that carry the most engineering
 * signal come first and span two columns. Everything below them is evidence
 * that the fundamentals were there before the specialisation.
 */
export const projects: Project[] = [
  {
    slug: "secop-ii",
    title: "SECOP II — Public Procurement Analytics",
    tagline:
      "A daily ELT pipeline over every public contract in Colombia, asking four questions of the data.",
    problem:
      "Colombia publishes all public contracting through SECOP II, but the raw feed is unusable for analysis: values go unreported, entity names are inconsistent, and the volume makes ad-hoc querying expensive.",
    decisions: [
      "Modelled the warehouse as ELT rather than ETL — land raw in GCS, transform in BigQuery with dbt, so a bad transform never costs a re-extract.",
      "Pre-aggregated into marts, keeping only supplier concentration as a live fact-table query (~163 MiB per entity); the entity picker is served from memory instead.",
      "Treated missing data as a first-class value: a null renders as a hatched gap, never a zero, because a confident zero is a wrong answer where no answer exists.",
      "Encoded that distinction as texture rather than colour, so it survives greyscale, printing and colour vision deficiency.",
      "Row counts are read live from the API's /health endpoint, never hardcoded — the marts rebuild daily and the figures drift.",
    ],
    outcome:
      "Serves 950,670 contracts across 3,442 entities for 2024. Rebuilds daily on Airflow with nothing precomputed at build time.",
    stack: [
      "Python",
      "Airflow",
      "dbt",
      "BigQuery",
      "GCS",
      "FastAPI",
      "Cloud Run",
      "Terraform",
      "Docker",
      "Next.js",
      "D3",
    ],
    category: "Data Engineering",
    image: {
      src: "/secop2.png",
      alt: "SECOP II dashboard showing the daily pipeline stages and 2024 national contracting figures",
      width: 1200,
      height: 750,
    },
    // The repository is private, so only the live dashboard is linked.
    links: {
      live: "https://secop2.vercel.app",
      liveLabel: "Open dashboard",
    },
    featured: true,
  },
  {
    slug: "oncovision",
    title: "OncoVision — Breast Histology Classifier",
    tagline:
      "Multi-task EfficientNet-B0 over 7,909 histology slides, with Grad-CAM explanations.",
    problem:
      "Breast histology classification is usually framed as one binary question, but clinicians need the subtype too — and a model that cannot show why it decided is not usable in a clinical conversation.",
    decisions: [
      "Chose a single multi-task head over two separate models: benign/malignant and the 8 clinical subtypes share the same features, so one backbone learns both and cannot contradict itself.",
      "Picked EfficientNet-B0 for its accuracy-per-parameter — the model had to fit a free-tier inference container, not a training cluster.",
      "Added Grad-CAM heatmaps so every prediction ships with the region that drove it.",
      "Paired the classifier with an AlphaFold2 structural comparison of PALB2 (wild-type vs mutant) in an interactive 3D viewer.",
    ],
    outcome: "Best validation AUC-ROC of 0.89 on the BreaKHis dataset.",
    stack: [
      "PyTorch",
      "EfficientNet-B0",
      "Grad-CAM",
      "FastAPI",
      "AlphaFold2",
      "Python",
      "NGL Viewer",
    ],
    category: "Machine Learning",
    image: {
      src: "/oncovision.jpeg",
      alt: "OncoVision interface showing a histology slide beside its Grad-CAM heatmap",
      width: 1200,
      height: 700,
    },
    links: {
      live: "https://huggingface.co/spaces/DanielP19/oncovision",
      liveLabel: "Try on Hugging Face",
      repo: "https://github.com/Danielpinedasalazar/hackaton.git",
    },
    featured: true,
  },
  {
    slug: "ecommerce",
    title: "Modern E-Commerce Platform",
    tagline:
      "Full-stack storefront with three payment rails and a protected admin dashboard.",
    problem:
      "Building a storefront that accepts PayPal, Stripe and cash on delivery without the checkout branching into three incompatible flows.",
    decisions: [
      "Normalised all three payment methods behind one order state machine, so the fulfilment path is identical regardless of how the customer paid.",
      "Validated every boundary with Zod schemas shared between client and server, so the form and the API can never disagree about what is valid.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Zod",
      "Stripe",
      "PayPal",
      "Jest",
    ],
    category: "Web Development",
    image: {
      src: "/project-1.jpg",
      alt: "E-commerce storefront showing the product catalog and cart",
      width: 1200,
      height: 700,
    },
    links: {
      live: "https://web-app-iota-three.vercel.app",
      repo: "https://github.com/Danielpinedasalazar/WebApp.git",
    },
  },
  {
    slug: "blogs-api",
    title: "NestJS Blogs API",
    tagline:
      "REST API with dual authentication, media handling and end-to-end tests, deployed on EC2.",
    problem:
      "A blogging backend that supports both password and Google identities without maintaining two divergent auth paths.",
    decisions: [
      "Unified JWT and Google OAuth onto a single guard, so authorisation logic never needs to know which identity provider issued the session.",
      "Documented the surface with Swagger generated from the DTOs themselves, keeping the contract and the code from drifting apart.",
    ],
    stack: [
      "NestJS",
      "TypeORM",
      "PostgreSQL",
      "Swagger",
      "JWT",
      "Google OAuth",
      "AWS EC2",
      "Jest",
    ],
    category: "Web Development",
    image: {
      src: "/project-2.jpg",
      alt: "Swagger documentation page listing the blogs API endpoints",
      width: 1200,
      height: 700,
    },
    links: {
      live: "http://ec2-3-138-192-158.us-east-2.compute.amazonaws.com/api#/",
      liveLabel: "API docs",
      repo: "https://github.com/Danielpinedasalazar/BlogPosts.git",
    },
  },
  {
    slug: "airline-booking",
    title: "Airline Booking System",
    tagline:
      "Spring Boot API and React SPA with three distinct roles over shared inventory.",
    problem:
      "Seat inventory has to stay consistent while customers, admins and pilots all act on it with different permissions.",
    decisions: [
      "Enforced role boundaries server-side rather than in the SPA, so the React client is a convenience layer and never the security boundary.",
    ],
    stack: ["Spring Boot", "Java", "MySQL", "React", "JWT", "Vite"],
    category: "Web Development",
    image: {
      src: "/project-3.png",
      alt: "Airline booking interface showing seat selection",
      width: 1200,
      height: 700,
    },
    links: {
      live: "https://daniel-airlines.vercel.app/home",
      repo: "https://github.com/Danielpinedasalazar/Booking-Flights.git",
    },
  },
];
