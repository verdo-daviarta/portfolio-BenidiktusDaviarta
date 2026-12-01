export type Credential = {
  id: string;
  title: string;
  issuer: string;
  category: string;
  date: string;
  dateLabel: string;
  image: { src: string; width: number; height: number };
  format: "image" | "pdf";
  verificationUrl: string;
};
