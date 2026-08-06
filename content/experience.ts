import type { ExperienceEntry } from "@/lib/types";

export const experience: ExperienceEntry[] = [
  {
    slug: "appu",
    company: "APPU",
    role: "Full-Stack Engineer",
    start: "2024-01",
    period: "2024 — Present",
    summary:
      "Multi-module POS and e-commerce platform for institutional cafeterias, running on AWS ECS Fargate and provisioned as code.",
    highlights: [
      "Designed a DynamoDB access layer across 47+ repository modules, with Redis on ElastiCache for distributed sessions and caching.",
      "Implemented an Outbox pattern over SQS FIFO so data synchronisation survives partial failure instead of silently diverging.",
      "Integrated the Wompi payment gateway with webhook-based transaction confirmation, and Contentful for editable content.",
      "Containerised the stack with Docker Compose against a local DynamoDB, automating image builds to ECR.",
      "Covered the data layer with pytest and moto, mocking DynamoDB so tests run without touching AWS.",
      "Delivered operational reporting with XlsxWriter and analytics dashboards with Dash and Pandas.",
    ],
    stack: [
      "Django",
      "Python",
      "AWS ECS Fargate",
      "DynamoDB",
      "SQS",
      "Redis",
      "S3",
      "Docker",
      "CloudFormation",
      "Pandas",
      "pytest",
    ],
  },
  {
    slug: "molok",
    company: "Molok",
    role: "Full-Stack Engineer",
    start: "2024-01",
    end: "2024-12",
    period: "2024",
    summary:
      "Motorcycle credit platform covering inventory, loan origination, customer validation, portfolio tracking and payments.",
    highlights: [
      "Built a combined risk engine scoring primary borrower and co-borrower across 6 risk levels from delinquency, insolvency and outstanding obligations.",
      "Cached bureau results in DynamoDB for 90 days, cutting repeat lookups against a rate-limited external service.",
      "Integrated Procrédito over SOAP for real-time credit scores, isolating the legacy protocol behind an internal interface.",
      "Secured three role boundaries — management, advisor, customer — with JWT and S3-backed document storage.",
    ],
    stack: [
      "Django",
      "Python",
      "DynamoDB",
      "Redis",
      "S3",
      "SOAP",
      "JWT",
      "Jinja2",
      "JavaScript",
    ],
  },
];
