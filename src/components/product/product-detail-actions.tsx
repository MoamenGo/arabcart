"use client";

import { Minus, Plus, Zap } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart-store";
import type { Product } from "@/types";

export function ProductDetailActions({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const addProduct = useCartStore((state) => state.addProduct);
  const out = product.stock_quantity <= 0;

  return (
    <div className="grid gap-4">
      <div className="flex items-center gap-3">
        <span className="font-bold">الكمية</span>
        <div className="flex h-11 items-center rounded-md border border-slate-200 bg-white">
          <button className="grid size-11 place-items-center" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="تقليل الكمية">
            <Minus className="size-4" />
          </button>
          <span className="w-10 text-center font-black">{quantity}</span>
          <button className="grid size-11 place-items-center" onClick={() => setQuantity((value) => Math.min(product.stock_quantity, value + 1))} aria-label="زيادة الكمية">
            <Plus className="size-4" />
          </button>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <AddToCartButton product={product} quantity={quantity} />
        <Button
          variant="secondary"
          disabled={out}
          onClick={() => {
            addProduct(product, quantity);
            window.location.href = "/checkout";
          }}
        >
          <Zap className="size-4" />
          اشتر الآن
        </Button>
      </div>
      <Link href="/cart" className="text-sm font-bold text-primary-700">عرض السلة والمتابعة للدفع</Link>
    </div>
  );
}
