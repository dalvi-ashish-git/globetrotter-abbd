export const APP_NAME = "GlobeTrotter";

export const APP_DESCRIPTION =
  "Plan multi-city trips, discover activities, and track travel budgets.";

/** Primary navigation shown in the authenticated dashboard sidebar. */
export const DASHBOARD_NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/trips", label: "My Trips" },
  { href: "/search", label: "Search" },
  { href: "/community", label: "Community" },
  { href: "/profile", label: "Profile" },
] as const;

/** Routes that require an authenticated session. */
export const PROTECTED_ROUTES = [
  "/dashboard",
  "/trips",
  "/search",
  "/profile",
] as const;

/** Routes only accessible with the ADMIN role. */
export const ADMIN_ROUTES = ["/admin"] as const;

/** Default redirect target after a successful login. */
export const DEFAULT_LOGIN_REDIRECT = "/dashboard";

/** Supported currencies for trip budgets. */
export const SUPPORTED_CURRENCIES = ["USD", "EUR", "GBP", "INR", "JPY"] as const;