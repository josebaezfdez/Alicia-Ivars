export type Language = "es" | "en" | "de";

export interface InsuranceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  target?: string;
  risks?: string[];
  products?: string[];
  cta: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface VehicleType {
  id: string;
  name: string;
  desc: string;
  seats: number;
  bags: number;
  image: string;
}
