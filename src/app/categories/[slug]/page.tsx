import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product/product-grid";
import { getCategoryBySlug, products } from "@/data/catalog";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const category = getCategoryBySlug(resolvedParams.slug);
  if (!category) notFound();
  const categoryProducts = products.filter((product) => product.category_id === category.id);

  return (
    <div className="container-page py-10">
      <div className="mb-8 rounded-lg bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-black text-slate-950">{category.name_ar}</h1>
        <p className="mt-2 text-slate-600">{category.description}</p>
      </div>
      <ProductGrid products={categoryProducts} />
    </div>
  );
}
