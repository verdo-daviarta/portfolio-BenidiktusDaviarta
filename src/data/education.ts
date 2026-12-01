import type { Credential } from "./credentials";

export const educationDocuments: Credential[] = [
  {
    id: "bachelors-diploma",
    title: "Bachelor’s Diploma",
    issuer: "Gunadarma University · Management",
    category: "Bachelor’s Degree",
    date: "2019-08-31",
    dateLabel: "Issued",
    image: {
      src: "/education/bachelors-diploma.webp",
      width: 900,
      height: 636,
    },
    format: "pdf",
    verificationUrl: "/education/bachelors-diploma.pdf",
  },
  {
    id: "bachelors-transcript",
    title: "Bachelor’s Academic Transcript",
    issuer: "Gunadarma University · Management",
    category: "Bachelor’s Degree",
    date: "2019-08-31",
    dateLabel: "Graduation date",
    image: {
      src: "/education/bachelors-transcript.webp",
      width: 900,
      height: 1274,
    },
    format: "pdf",
    verificationUrl: "/education/bachelors-transcript.pdf",
  },
  {
    id: "masters-thesis-defense-result",
    title: "Master’s Thesis Defense Result",
    issuer: "Gunadarma University · Information Systems Management",
    category: "Master’s Degree",
    date: "2026-08-14",
    dateLabel: "Decision date",
    image: {
      src: "/education/masters-thesis-defense-result.webp",
      width: 900,
      height: 1274,
    },
    format: "pdf",
    verificationUrl: "/education/masters-thesis-defense-result.pdf",
  },
  {
    id: "masters-transcript",
    title: "Master’s Academic Transcript",
    issuer: "Gunadarma University · Information Systems Management",
    category: "Master’s Degree",
    date: "2026-10-23",
    dateLabel: "Printed",
    image: {
      src: "/education/masters-transcript.webp",
      width: 900,
      height: 1274,
    },
    format: "pdf",
    verificationUrl: "/education/masters-transcript.pdf",
  },
];
