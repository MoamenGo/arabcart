import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";

export const metadata: Metadata = {
  title: "سلة التسوق"
};

export default function CartPage() {
  return (
    <div className="container-page py-10">
      <CartView />
    </div>
  );
}
