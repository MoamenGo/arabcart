import { z } from "zod";

export const checkoutSchema = z.object({
  customer_name: z.string().min(3, "اكتب الاسم الكامل"),
  customer_email: z.string().email("البريد الإلكتروني غير صحيح"),
  customer_phone: z.string().min(8, "رقم الهاتف غير صحيح"),
  shipping_address: z.string().min(10, "اكتب عنوانا واضحا للشحن"),
  notes: z.string().max(500, "الملاحظات طويلة جدا").optional(),
  payment_method: z.enum(["cod", "stripe", "paypal"], {
    required_error: "اختر طريقة الدفع"
  })
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
