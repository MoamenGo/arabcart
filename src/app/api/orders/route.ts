import { NextResponse } from "next/server";
import { storeConfig } from "@/config/store";
import { products } from "@/data/catalog";
import { sendMail } from "@/lib/email";
import { getStripe } from "@/lib/payments/stripe";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { generateOrderNumber } from "@/lib/utils";
import { checkoutSchema } from "@/lib/validations/checkout";
import type { CartItem, Order } from "@/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = checkoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "بيانات الطلب غير صحيحة." }, { status: 400 });
    }

    const items = (body.items ?? []) as CartItem[];
    if (!items.length) return NextResponse.json({ error: "السلة فارغة." }, { status: 400 });

    for (const item of items) {
      const product = products.find((entry) => entry.id === item.productId);
      if (!product || product.stock_quantity <= 0 || item.quantity > product.stock_quantity) {
        return NextResponse.json({ error: `المنتج ${item.name} غير متوفر بالكمية المطلوبة.` }, { status: 409 });
      }
    }

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping_fee = storeConfig.shippingFee;
    const tax = subtotal * storeConfig.taxRate;
    const total = subtotal + shipping_fee + tax;
    const now = new Date().toISOString();
    const order: Order = {
      id: crypto.randomUUID(),
      order_number: generateOrderNumber(),
      status: "pending",
      payment_method: parsed.data.payment_method,
      payment_status: parsed.data.payment_method === "cod" ? "pending" : "pending",
      subtotal,
      shipping_fee,
      tax,
      total,
      customer_name: parsed.data.customer_name,
      customer_email: parsed.data.customer_email,
      customer_phone: parsed.data.customer_phone,
      shipping_address: parsed.data.shipping_address,
      notes: parsed.data.notes,
      created_at: now,
      updated_at: now,
      items: items.map((item) => ({
        id: crypto.randomUUID(),
        order_id: "",
        product_id: item.productId,
        product_name: item.name,
        quantity: item.quantity,
        unit_price: item.price,
        total_price: item.price * item.quantity
      }))
    };

    const supabase = createSupabaseAdminClient();
    if (supabase) {
      await supabase.from("orders").insert({
        id: order.id,
        order_number: order.order_number,
        status: order.status,
        payment_method: order.payment_method,
        payment_status: order.payment_status,
        subtotal,
        shipping_fee,
        tax,
        total,
        customer_name: order.customer_name,
        customer_email: order.customer_email,
        customer_phone: order.customer_phone,
        shipping_address: order.shipping_address,
        notes: order.notes
      });
      await supabase.from("order_items").insert(
        order.items.map((item) => ({
          ...item,
          order_id: order.id
        }))
      );
    }

    await sendMail({
      to: order.customer_email,
      subject: `تأكيد طلبك ${order.order_number}`,
      html: `<div dir="rtl"><h1>تم استلام طلبك</h1><p>رقم الطلب: ${order.order_number}</p><p>الإجمالي: ${total}</p></div>`
    });
    if (process.env.ADMIN_EMAIL) {
      await sendMail({
        to: process.env.ADMIN_EMAIL,
        subject: `طلب جديد ${order.order_number}`,
        html: `<div dir="rtl"><p>طلب جديد من ${order.customer_name}</p><p>الإجمالي: ${total}</p></div>`
      });
    }

    if (parsed.data.payment_method === "stripe") {
      const stripe = getStripe();
      if (!stripe) return NextResponse.json({ error: "Stripe غير مفعّل. أضف مفاتيح الاختبار أو اختر الدفع عند الاستلام." }, { status: 400 });
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        payment_method_types: ["card"],
        line_items: items.map((item) => ({
          quantity: item.quantity,
          price_data: {
            currency: storeConfig.currency.toLowerCase(),
            unit_amount: Math.round(item.price * 100),
            product_data: { name: item.name }
          }
        })),
        success_url: `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/orders?created=${order.order_number}`,
        cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/checkout`
      });
      return NextResponse.json({ redirectUrl: session.url });
    }

    if (parsed.data.payment_method === "paypal") {
      return NextResponse.json({ error: "مسار PayPal Sandbox جاهز معماريا. فعّل مفاتيح PayPal لاستخدام create/capture في الإنتاج." }, { status: 400 });
    }

    return NextResponse.json({ order });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "حدث خطأ غير متوقع أثناء إنشاء الطلب." }, { status: 500 });
  }
}
