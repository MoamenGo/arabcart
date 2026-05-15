"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { CreditCard, HandCoins, WalletCards } from "lucide-react";
import { Button, LinkButton } from "@/components/ui/button";
import { storeConfig } from "@/config/store";
import { formatCurrency } from "@/lib/utils";
import { checkoutSchema, type CheckoutInput } from "@/lib/validations/checkout";
import { useCartStore } from "@/stores/cart-store";

export function CheckoutForm() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCartStore();
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const subtotalValue = subtotal();
  const shipping = items.length ? storeConfig.shippingFee : 0;
  const tax = subtotalValue * storeConfig.taxRate;
  const total = subtotalValue + shipping + tax;

  const form = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { payment_method: "cod", notes: "" }
  });

  async function onSubmit(values: CheckoutInput) {
    if (!items.length) {
      setMessage("السلة فارغة.");
      return;
    }

    setLoading(true);
    setMessage(null);
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, items })
    });
    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setMessage(data.error ?? "تعذر إنشاء الطلب.");
      return;
    }

    if (data.redirectUrl) {
      window.location.href = data.redirectUrl;
      return;
    }

    clearCart();
    router.push(`/orders?created=${data.order.order_number}`);
  }

  if (!items.length) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-12 text-center">
        <h1 className="text-2xl font-black">لا توجد منتجات للدفع</h1>
        <p className="mt-2 text-slate-600">أضف منتجات للسلة أولا.</p>
        <LinkButton href="/products" className="mt-6">تصفح المنتجات</LinkButton>
      </div>
    );
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <section className="grid gap-5 rounded-lg border border-slate-200 bg-white p-5">
        <h1 className="text-2xl font-black">إتمام الطلب</h1>
        {[
          ["customer_name", "الاسم الكامل", "text"],
          ["customer_email", "البريد الإلكتروني", "email"],
          ["customer_phone", "رقم الهاتف", "tel"]
        ].map(([name, label, type]) => (
          <div key={name}>
            <label className="mb-2 block text-sm font-black">{label}</label>
            <input {...form.register(name as keyof CheckoutInput)} type={type} className="h-12 w-full rounded-md border border-slate-200 px-4" />
            <p className="mt-1 text-sm text-rose-600">{form.formState.errors[name as keyof CheckoutInput]?.message}</p>
          </div>
        ))}
        <div>
          <label className="mb-2 block text-sm font-black">عنوان الشحن</label>
          <textarea {...form.register("shipping_address")} rows={4} className="w-full rounded-md border border-slate-200 p-4" />
          <p className="mt-1 text-sm text-rose-600">{form.formState.errors.shipping_address?.message}</p>
        </div>
        <div>
          <label className="mb-2 block text-sm font-black">ملاحظات الطلب</label>
          <textarea {...form.register("notes")} rows={3} className="w-full rounded-md border border-slate-200 p-4" />
        </div>
        <div>
          <label className="mb-3 block text-sm font-black">طريقة الدفع</label>
          <div className="grid gap-3 md:grid-cols-3">
            {[
              { value: "cod", Icon: HandCoins, label: "الدفع عند الاستلام" },
              { value: "stripe", Icon: CreditCard, label: "Stripe Test" },
              { value: "paypal", Icon: WalletCards, label: "PayPal Sandbox" }
            ].map(({ value, Icon, label }) => (
              <label key={value} className="flex cursor-pointer items-center gap-3 rounded-md border border-slate-200 p-4 has-[:checked]:border-primary-600 has-[:checked]:bg-primary-50">
                <input type="radio" value={value} {...form.register("payment_method")} className="accent-primary-600" />
                <Icon className="size-5" />
                <span className="text-sm font-bold">{label}</span>
              </label>
            ))}
          </div>
        </div>
        {message ? <div className="rounded-md bg-rose-50 p-3 text-sm font-bold text-rose-700">{message}</div> : null}
      </section>

      <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="mb-4 text-xl font-black">ملخص الطلب</h2>
        <div className="mb-4 grid gap-3">
          {items.map((item) => (
            <div key={item.productId} className="flex justify-between gap-3 text-sm">
              <span>{item.name} × {item.quantity}</span>
              <strong>{formatCurrency(item.price * item.quantity)}</strong>
            </div>
          ))}
        </div>
        <div className="grid gap-3 border-t border-slate-200 pt-4 text-sm">
          <div className="flex justify-between"><span>المجموع الفرعي</span><strong>{formatCurrency(subtotalValue)}</strong></div>
          <div className="flex justify-between"><span>الشحن</span><strong>{formatCurrency(shipping)}</strong></div>
          <div className="flex justify-between"><span>الضريبة</span><strong>{formatCurrency(tax)}</strong></div>
          <div className="flex justify-between text-lg"><span>الإجمالي</span><strong>{formatCurrency(total)}</strong></div>
        </div>
        <Button disabled={loading} className="mt-5 w-full" type="submit">{loading ? "جار تأكيد الطلب..." : "تأكيد الطلب"}</Button>
      </aside>
    </form>
  );
}
