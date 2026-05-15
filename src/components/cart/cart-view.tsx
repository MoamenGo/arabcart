"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { LinkButton, Button } from "@/components/ui/button";
import { storeConfig } from "@/config/store";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/stores/cart-store";

export function CartView() {
  const { items, updateQuantity, removeItem, clearCart, subtotal } = useCartStore();
  const subtotalValue = subtotal();
  const shipping = items.length ? storeConfig.shippingFee : 0;
  const tax = subtotalValue * storeConfig.taxRate;
  const total = subtotalValue + shipping + tax;

  if (!items.length) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-12 text-center">
        <h1 className="text-2xl font-black text-slate-950">سلتك فارغة</h1>
        <p className="mt-2 text-slate-600">ابدأ بإضافة منتجاتك المفضلة ثم عد لإتمام الطلب.</p>
        <LinkButton href="/products" className="mt-6">تصفح المنتجات</LinkButton>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <section className="rounded-lg border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 p-4">
          <h1 className="text-2xl font-black">سلة التسوق</h1>
          <Button variant="ghost" onClick={clearCart}>تفريغ السلة</Button>
        </div>
        <div className="divide-y divide-slate-200">
          {items.map((item) => (
            <div key={item.productId} className="grid gap-4 p-4 sm:grid-cols-[96px_1fr_auto] sm:items-center">
              <div className="relative aspect-square overflow-hidden rounded-md bg-slate-100">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div>
                <Link href={`/product/${item.slug}`} className="font-black text-slate-950 hover:text-primary-700">{item.name}</Link>
                <div className="mt-1 text-sm text-slate-500">{formatCurrency(item.price)}</div>
                <div className="mt-1 text-xs text-slate-500">المخزون المتاح: {item.stock}</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex h-10 items-center rounded-md border border-slate-200">
                  <button className="grid size-10 place-items-center" onClick={() => updateQuantity(item.productId, item.quantity - 1)} aria-label="تقليل">
                    <Minus className="size-4" />
                  </button>
                  <span className="w-9 text-center font-black">{item.quantity}</span>
                  <button className="grid size-10 place-items-center" onClick={() => updateQuantity(item.productId, item.quantity + 1)} aria-label="زيادة">
                    <Plus className="size-4" />
                  </button>
                </div>
                <button className="grid size-10 place-items-center rounded-md text-rose-600 hover:bg-rose-50" onClick={() => removeItem(item.productId)} aria-label="حذف المنتج">
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="mb-4 text-xl font-black">ملخص الطلب</h2>
        <div className="grid gap-3 text-sm">
          <div className="flex justify-between"><span>المجموع الفرعي</span><strong>{formatCurrency(subtotalValue)}</strong></div>
          <div className="flex justify-between"><span>الشحن</span><strong>{formatCurrency(shipping)}</strong></div>
          <div className="flex justify-between"><span>الضريبة</span><strong>{formatCurrency(tax)}</strong></div>
          <div className="flex justify-between border-t border-slate-200 pt-3 text-lg"><span>الإجمالي</span><strong>{formatCurrency(total)}</strong></div>
        </div>
        <LinkButton href="/checkout" className="mt-5 w-full">إتمام الشراء</LinkButton>
      </aside>
    </div>
  );
}
