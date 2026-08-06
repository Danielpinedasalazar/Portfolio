import { Boxes, Brain, Database, Layers } from "lucide-react";
import type { SkillGroup } from "@/lib/types";

/**
 * Ordered to match the positioning: data and infrastructure first, because
 * that is the direction of travel, with application work below it as evidence
 * of production experience. Every entry here appears in shipped work — this
 * list and the experience section are not allowed to disagree.
 */
export const skillGroups: SkillGroup[] = [
  {
    slug: "data",
    category: "Data & Pipelines",
    icon: Database,
    items: [
      "Python",
      "SQL",
      "Airflow",
      "dbt",
      "BigQuery",
      "DynamoDB",
      "PostgreSQL",
      "Pandas",
    ],
  },
  {
    slug: "infra",
    category: "Cloud & Infrastructure",
    icon: Boxes,
    items: [
      "AWS ECS Fargate",
      "GCP Cloud Run",
      "Terraform",
      "CloudFormation",
      "Docker",
      "S3 / GCS",
      "SQS",
      "Redis",
    ],
  },
  {
    slug: "ml",
    category: "Machine Learning",
    icon: Brain,
    items: [
      "PyTorch",
      "Scikit-learn",
      "EfficientNet",
      "Grad-CAM",
      "NumPy",
      "Matplotlib",
      "Jupyter",
    ],
  },
  {
    slug: "app",
    category: "Application",
    icon: Layers,
    items: [
      "Django",
      "FastAPI",
      "TypeScript",
      "Next.js",
      "React",
      "NestJS",
      "REST APIs",
      "JWT / OAuth",
    ],
  },
];
