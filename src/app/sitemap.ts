import type { MetadataRoute } from "next";
import { categories, products } from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return [
    "", "/products", "/about", "/contact", "/faq", "/privacy", "/terms",
    ...products.map((product) => `/product/${product.slug}`),
    ...categories.map((category) => `/categories/${category.slug}`)
  ].map((path) => ({ url: `${base}${path}`, lastModified: new Date() }));
}
