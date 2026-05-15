"use client";

import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart-store";
import type { Product } from "@/types";

export function AddToCartButton({ product, quantity = 1, className }: { product: Product; quantity?: number; className?: string }) {
  const addProduct = useCartStore((state) => state.addProduct);
  const [added, setAdded] = useState(false);
  const isOut = product.stock_quantity <= 0;

  return (
    <Button
      className={className}
      disabled={isOut}
      onClick={() => {
        addProduct(product, quantity);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1300);
      }}
    >
      <ShoppingCart className="size-4" />
      {isOut ? "غير متوفر" : added ? "تمت الإضافة" : "أضف للسلة"}
    </Button>
  );
}
