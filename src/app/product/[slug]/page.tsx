import Image from "next/image";
import { notFound } from "next/navigation";
import { Share2, Star } from "lucide-react";
import { ProductGrid } from "@/components/product/product-grid";
import { ProductDetailActions } from "@/components/product/product-detail-actions";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";
import { getCategoryName, getProductBySlug, products } from "@/data/catalog";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const product = getProductBySlug(resolvedParams.slug);
  if (!product) notFound();

  const price = product.sale_price ?? product.price;
  const related = products.filter((item) => item.category_id === product.category_id && item.id !== product.id).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name_ar,
    sku: product.sku,
    offers: { "@type": "Offer", price, priceCurrency: "EGP", availability: product.stock_quantity > 0 ? "InStock" : "OutOfStock" }
  };

  return (
    <div className="container-page py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="grid gap-4">
          <div className="relative aspect-square overflow-hidden rounded-lg bg-slate-100">
            <Image src={product.image_url} alt={product.name_ar} fill priority className="object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {product.gallery.map((img, index) => (
              <div key={`${img}-${index}`} className="relative aspect-square overflow-hidden rounded-md bg-slate-100">
                <Image src={img} alt={`${product.name_ar} ${index + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        <section className="space-y-5">
          <Badge>{getCategoryName(product.category_id)}</Badge>
          <h1 className="text-3xl font-black leading-tight text-slate-950 md:text-4xl">{product.name_ar}</h1>
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1 text-sm font-bold text-amber-600"><Star className="size-4 fill-amber-400" />{product.rating}</span>
            <span className="text-sm text-slate-500">SKU: {product.sku}</span>
            <span className={product.stock_quantity > 0 ? "text-sm font-bold text-emerald-700" : "text-sm font-bold text-rose-700"}>
              {product.stock_quantity > 0 ? `متوفر: ${product.stock_quantity} قطعة` : "غير متوفر حاليا"}
            </span>
          </div>
          <div className="flex items-end gap-3">
            <span className="text-3xl font-black text-primary-700">{formatCurrency(price)}</span>
            {product.sale_price ? <span className="text-slate-400 line-through">{formatCurrency(product.price)}</span> : null}
          </div>
          <p className="text-lg leading-9 text-slate-600">{product.description_ar}</p>
          <ProductDetailActions product={product} />
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <h2 className="mb-3 font-black">المواصفات</h2>
            <dl className="grid gap-3 text-sm">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between border-b border-slate-100 pb-2 last:border-0">
                  <dt className="font-bold text-slate-500">{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <button className="inline-flex items-center gap-2 text-sm font-bold text-slate-600"><Share2 className="size-4" /> مشاركة المنتج</button>
        </section>
      </div>

      <section className="mt-14">
        <h2 className="mb-6 text-2xl font-black">منتجات ذات صلة</h2>
        <ProductGrid products={related} />
      </section>
    </div>
  );
}
