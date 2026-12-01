import { gallery } from "./gallery";

export const portfolioSections = [
  {
    slug: "work-gallery",
    title: "Work gallery",
    description: "Test plans, screenshots, automation, and release evidence.",
    preview:
      "Test plans, automation demos, and screenshots from the projects I tested.",
  },
  {
    slug: "certifications",
    title: "Certifications",
    description:
      "I pursued these certifications to support my work, complement my studies, and build my skills through independent learning.",
    preview: "SAP courses and ISO awareness training.",
  },
  {
    slug: "education",
    title: "Education",
    description:
      "My academic records from Gunadarma University, from undergraduate study in Management to graduate study in Information Systems Management.",
    preview: "Bachelor’s and master’s records from Gunadarma University.",
  },
  {
    slug: "social-media",
    title: "Social media",
    description: "Find me on Instagram, Threads, and LinkedIn.",
    preview: "Instagram / Threads / LinkedIn",
  },
] as const;

export const workGalleryPreview = {
  screenshots: ["command-center-launcher", "ems-dashboard"]
    .map((id) => gallery.find((item) => item.id === id)?.thumbnail)
    .filter((thumbnail): thumbnail is string => Boolean(thumbnail)),
  repository: gallery.find((item) => item.id === "automation-source")
    ?.repositoryPreview,
};
