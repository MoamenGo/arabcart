import type { Metadata } from "next";
import { ProductFilters } from "@/components/product/product-filters";
import { ProductGrid } from "@/components/product/product-grid";
import { queryProducts, type ProductSearchParams } from "@/lib/catalog-query";

export const metadata: Metadata = {
  title: "المنتجات",
  description: "تصفح منتجات ArabCart مع فلاتر عربية كاملة."
};

export default async function ProductsPage({ searchParams }: { searchParams: Promise<ProductSearchParams> }) {
  const resolvedSearchParams = await searchParams;
  const result = queryProducts(resolvedSearchParams);

  return (
    <div className="container-page py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-950">كل المنتجات</h1>
        <p className="mt-2 text-slate-600">اختر المنتج المناسب واستخدم الفلاتر لتضييق النتائج.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <ProductFilters currentCategory={resolvedSearchParams.category} />
        <div>
          <div className="mb-4 text-sm font-bold text-slate-500">عدد النتائج: {result.length}</div>
          <ProductGrid products={result.slice(0, 24)} />
        </div>
      </div>
    </div>
  );
}
