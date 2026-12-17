export type HomeStatDto = {
  value: string;
  label: string;
};

export type PricingPlanDto = {
  name: string;
  tagline: string;
  monthly: number;
  annual: number;
  featured?: boolean;
  features: string[];
};

export type FaqItemDto = {
  question: string;
  answer: string;
};

export type StoryItemDto = {
  owner: string;
  business: string;
  duration: string;
  gradient: string;
};

export type HomeDataResponse = {
  stats: HomeStatDto[];
  plans: PricingPlanDto[];
  faqs: FaqItemDto[];
  stories: StoryItemDto[];
  whatsappNumber: string;
  source: "database" | "default";
};
