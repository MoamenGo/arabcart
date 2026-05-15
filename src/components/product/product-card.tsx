import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { formatCurrency } from "@/lib/utils";
import { getCategoryName } from "@/data/catalog";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  const price = product.sale_price ?? product.price;

  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <Link href={`/product/${product.slug}`} className="relative block aspect-[4/3] bg-slate-100">
        <Image src={product.image_url} alt={product.name_ar} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
        {product.sale_price ? <Badge className="absolute right-3 top-3 bg-rose-50 text-rose-700">خصم</Badge> : null}
      </Link>
      <div className="grid gap-3 p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
          <span>{getCategoryName(product.category_id)}</span>
          <span className="flex items-center gap-1"><Star className="size-3 fill-amber-400 text-amber-400" />{product.rating}</span>
        </div>
        <Link href={`/product/${product.slug}`} className="line-clamp-2 min-h-12 font-black text-slate-950 hover:text-primary-700">
          {product.name_ar}
        </Link>
        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="font-black text-primary-700">{formatCurrency(price)}</div>
            {product.sale_price ? <div className="text-xs text-slate-400 line-through">{formatCurrency(product.price)}</div> : null}
          </div>
          <span className={product.stock_quantity > 0 ? "text-xs font-bold text-emerald-700" : "text-xs font-bold text-rose-700"}>
            {product.stock_quantity > 0 ? "متوفر" : "نفد المخزون"}
          </span>
        </div>
        <AddToCartButton product={product} className="w-full" />
      </div>
    </article>
  );
}
