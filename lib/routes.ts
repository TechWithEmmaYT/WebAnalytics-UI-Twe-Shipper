export const routes = {
  home: "/",
  pricing: "/pricing",
  docs: "/#how-it-works",

  signUp: "/sign-up",
  verifyEmail: "/verify-email",
  welcome: "/welcome",
  signIn: "/sign-in",
  twoFactor: "/two-factor",
  forgotPassword: "/forgot-password",
  checkEmail: "/check-email",
  resetPassword: "/reset-password",

  addSite: "/sites/new",
  installScript: "/sites/new/install",

  dashboard: "/dashboard",
  realtime: "/dashboard/realtime",
  revenue: "/dashboard/revenue",
  goals: "/dashboard/goals",
  siteSettings: "/dashboard/settings",

  settings: "/settings",
  preferences: "/settings/preferences",
  notifications: "/settings/notifications",
  security: "/settings/security",
  apiKeys: "/settings/api-keys",
  billing: "/settings/billing",
  invoices: "/settings/billing/invoices",
} as const;

export type Route = (typeof routes)[keyof typeof routes];
