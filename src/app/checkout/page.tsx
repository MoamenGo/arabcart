import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/checkout-form";

export const metadata: Metadata = {
  title: "إتمام الطلب"
};

export default function CheckoutPage() {
  return (
    <div className="container-page py-10">
      <CheckoutForm />
    </div>
  );
}
