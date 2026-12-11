import type { Credential } from "./credentials";

export const certifications: Credential[] = [
  {
    id: "sap-overview",
    title: "SAP01 – SAP Overview",
    issuer: "Edugate · SAP University Partnership Program",
    category: "SAP",
    date: "2025-03-17",
    dateLabel: "Issued",
    image: {
      src: "/certifications/sap-overview.webp",
      width: 1440,
      height: 2061,
    },
    format: "image",
    verificationUrl:
      "http://check.upp-sap.com:88/validasi%20sertifikat/hasil%20query.php?id=30303030303131383933303030313035&view=View",
  },
  {
    id: "sap-plm200",
    title: "PLM200 – Business Processes in Project Management",
    issuer: "Edugate · SAP University Partnership Program",
    category: "SAP",
    date: "2025-03-17",
    dateLabel: "Issued",
    image: {
      src: "/certifications/sap-plm200.webp",
      width: 1440,
      height: 2053,
    },
    format: "image",
    verificationUrl:
      "http://check.upp-sap.com:88/validasi%20sertifikat/hasil%20query.php?id=30303030303131383932303030313035&view=View",
  },
  {
    id: "iso-9001",
    title: "ISO 9001:2015 Awareness",
    issuer: "Mutiara Mutu Sertifikasi",
    category: "ISO Standards",
    date: "2019-11-23",
    dateLabel: "Training date",
    image: {
      src: "/certifications/iso-9001.webp",
      width: 960,
      height: 679,
    },
    format: "pdf",
    verificationUrl: "/certifications/iso-9001.pdf",
  },
  {
    id: "iso-14001",
    title: "ISO 14001:2015 Awareness",
    issuer: "Mutiara Mutu Sertifikasi",
    category: "ISO Standards",
    date: "2019-11-23",
    dateLabel: "Training date",
    image: {
      src: "/certifications/iso-14001.webp",
      width: 960,
      height: 679,
    },
    format: "pdf",
    verificationUrl: "/certifications/iso-14001.pdf",
  },
  {
    id: "juaracoding-sqa",
    title: "Bootcamp Software Quality Assurance",
    issuer: "Juara Coding · PT Danamas Insan Kreasi Andalan",
    category: "Software Quality Assurance",
    date: "2024-03-22",
    dateLabel: "Issued",
    image: {
      src: "/certifications/juaracoding-sqa.webp",
      width: 960,
      height: 679,
    },
    format: "pdf",
    verificationUrl: "/certifications/juaracoding-sqa.pdf",
  },
];
