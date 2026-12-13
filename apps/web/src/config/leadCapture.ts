export const LEAD_CAPTURE_WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbx5Fa8umn452S1YGT6gp8gfSNwMMmLM-0lacejXUQNGswJyWXvoeH9oicmTlIOzKWpO/exec";

export const LEAD_CAPTURE_ADMINS = {
  Bunzaa: {
    adminKey: "Bunzaa",
    businessName: "Bunzaa",
  },
  KanchanMedicos: {
    adminKey: "KanchanMedicos",
    businessName: "Kanchan Medicos",
  },
  DevanshSports: {
    adminKey: "DevanshSports",
    businessName: "Devansh Sports",
  },
  DowntownSmoothie: {
    adminKey: "DowntownSmoothie",
    businessName: "Downtown Smoothie",
  },
} as const;

export type LeadCaptureAdminKey = keyof typeof LEAD_CAPTURE_ADMINS;
