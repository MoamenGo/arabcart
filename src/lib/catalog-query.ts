import { products } from "@/data/catalog";

export type ProductSearchParams = {
  category?: string;
  min?: string;
  max?: string;
  available?: string;
  sort?: string;
  q?: string;
};

export function queryProducts(params: ProductSearchParams) {
  const min = params.min ? Number(params.min) : undefined;
  const max = params.max ? Number(params.max) : undefined;
  let result = products.filter((product) => product.is_active);

  if (params.category) result = result.filter((product) => product.category_id === params.category);
  if (params.q) result = result.filter((product) => product.name_ar.includes(params.q ?? "") || product.description_ar.includes(params.q ?? ""));
  if (Number.isFinite(min)) result = result.filter((product) => (product.sale_price ?? product.price) >= Number(min));
  if (Number.isFinite(max)) result = result.filter((product) => (product.sale_price ?? product.price) <= Number(max));
  if (params.available) result = result.filter((product) => product.stock_quantity > 0);

  switch (params.sort) {
    case "price-asc":
      result = [...result].sort((a, b) => (a.sale_price ?? a.price) - (b.sale_price ?? b.price));
      break;
    case "price-desc":
      result = [...result].sort((a, b) => (b.sale_price ?? b.price) - (a.sale_price ?? a.price));
      break;
    case "best":
      result = [...result].sort((a, b) => b.sold_count - a.sold_count);
      break;
    default:
      result = [...result].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
  }

  return result;
}
