import { z } from "zod";

export const productSchema = z.object({
  name_ar: z.string().min(2, "اسم المنتج مطلوب"),
  price: z.coerce.number().positive("السعر مطلوب"),
  sale_price: z.coerce.number().nonnegative().optional(),
  stock_quantity: z.coerce.number().int().min(0, "الكمية لا يمكن أن تكون سالبة"),
  sku: z.string().min(2, "SKU مطلوب"),
  description_ar: z.string().min(10, "الوصف قصير جدا"),
  category_id: z.string().min(1, "اختر التصنيف")
});
