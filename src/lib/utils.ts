import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { storeConfig } from "@/config/store";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("ar-EG", {
    style: "currency",
    currency: storeConfig.currency,
    maximumFractionDigits: 0
  }).format(value);
}

export function slugifyArabic(input: string) {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^\u0600-\u06FFa-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function generateOrderNumber() {
  return `AC-${Date.now().toString().slice(-8)}`;
}
