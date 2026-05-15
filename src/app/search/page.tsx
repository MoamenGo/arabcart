import { ProductGrid } from "@/components/product/product-grid";
import { queryProducts } from "@/lib/catalog-query";

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const resolvedSearchParams = await searchParams;
  const result = queryProducts({ q: resolvedSearchParams.q });

  return (
    <div className="container-page py-10">
      <h1 className="text-3xl font-black text-slate-950">نتائج البحث</h1>
      <p className="mt-2 text-slate-600">عرض النتائج المطابقة لعبارة: {resolvedSearchParams.q || "كل المنتجات"}</p>
      <div className="mt-8">
        <ProductGrid products={result} />
      </div>
    </div>
  );
}
