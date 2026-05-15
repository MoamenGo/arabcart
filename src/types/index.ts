export type Role = "customer" | "admin";

export type Category = {
  id: string;
  name_ar: string;
  slug: string;
  description: string;
  image_url: string;
  is_active: boolean;
  created_at: string;
};

export type Product = {
  id: string;
  name_ar: string;
  slug: string;
  description_ar: string;
  specifications: Record<string, string>;
  price: number;
  sale_price?: number | null;
  sku: string;
  stock_quantity: number;
  category_id: string;
  image_url: string;
  gallery: string[];
  is_featured: boolean;
  is_active: boolean;
  rating: number;
  sold_count: number;
  created_at: string;
  updated_at: string;
};

export type CartItem = {
  productId: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  quantity: number;
  stock: number;
};

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export type PaymentMethod = "cod" | "stripe" | "paypal";
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export type Order = {
  id: string;
  user_id?: string | null;
  order_number: string;
  status: OrderStatus;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  subtotal: number;
  shipping_fee: number;
  tax: number;
  total: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: string;
  notes?: string | null;
  items: OrderItem[];
  created_at: string;
  updated_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  total_price: number;
};
