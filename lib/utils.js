import { CREDITS_PER_DOLLAR } from "./constants";

export function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatNumber(value = 0) {
  return Number(value).toLocaleString("en-US");
}

export function creditsToDollars(credits = 0) {
  return Math.round((credits / CREDITS_PER_DOLLAR) * 100) / 100;
}

// percent of the goal raised (capped at 100 for the meter)
export function progressOf(raised = 0, goal = 1) {
  if (!goal) return 0;
  return Math.min(Math.round((raised / goal) * 100), 100);
}

// "12 days left", "Last day" or "Ended"
export function daysLeft(deadline) {
  const end = new Date(deadline);
  end.setHours(23, 59, 59, 999);
  const diff = Math.ceil((end - new Date()) / (1000 * 60 * 60 * 24));
  if (diff < 1) return "Ended";
  if (diff === 1) return "Last day";
  return `${diff} days left`;
}

export function timeAgo(value) {
  const seconds = Math.floor((Date.now() - new Date(value)) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(value);
}

export function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

// home route for each role inside the dashboard
export function dashboardHome(role) {
  if (role === "admin") return "/dashboard/admin";
  if (role === "creator") return "/dashboard/creator";
  return "/dashboard/supporter";
}

// only allow redirects inside this site
export function safeRedirect(value) {
  if (value && value.startsWith("/") && !value.startsWith("//")) return value;
  return null;
}
