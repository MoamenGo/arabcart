import { NextResponse } from "next/server";
import { getPayPalConfig } from "@/lib/payments/paypal";

export async function POST() {
  const config = getPayPalConfig();
  if (!config.clientId || !config.clientSecret) {
    return NextResponse.json({
      error: "PayPal Sandbox غير مفعّل. أضف PAYPAL_CLIENT_ID وPAYPAL_CLIENT_SECRET."
    }, { status: 400 });
  }

  return NextResponse.json({
    status: "ready",
    message: "أضف خطوة create/capture حسب حساب PayPal Sandbox الخاص بالعميل."
  });
}
