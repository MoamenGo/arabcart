"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(formData: FormData) {
    setLoading(true);
    setMessage(null);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    const fullName = String(formData.get("full_name") ?? "");
    const supabase = createSupabaseBrowserClient();

    if (!supabase) {
      setLoading(false);
      setMessage("وضع العرض يعمل بدون Supabase. أضف مفاتيح Supabase لتفعيل التسجيل والدخول.");
      return;
    }

    const result =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password, options: { data: { full_name: fullName, role: "customer" } } });

    setLoading(false);
    if (result.error) setMessage(result.error.message);
    else setMessage(mode === "login" ? "تم تسجيل الدخول بنجاح." : "تم إنشاء الحساب. افحص البريد إذا كان تأكيد البريد مفعلا.");
  }

  return (
    <form action={submit} className="mx-auto grid max-w-md gap-4 rounded-lg border border-slate-200 bg-white p-6">
      <h1 className="text-2xl font-black">{mode === "login" ? "تسجيل الدخول" : "إنشاء حساب جديد"}</h1>
      {mode === "register" ? (
        <div>
          <label className="mb-2 block text-sm font-black">الاسم الكامل</label>
          <input name="full_name" required className="h-12 w-full rounded-md border border-slate-200 px-4" />
        </div>
      ) : null}
      <div>
        <label className="mb-2 block text-sm font-black">البريد الإلكتروني</label>
        <input name="email" type="email" required className="h-12 w-full rounded-md border border-slate-200 px-4" />
      </div>
      <div>
        <label className="mb-2 block text-sm font-black">كلمة المرور</label>
        <input name="password" type="password" minLength={6} required className="h-12 w-full rounded-md border border-slate-200 px-4" />
      </div>
      <Button disabled={loading}>{loading ? "جار المعالجة..." : mode === "login" ? "دخول" : "تسجيل"}</Button>
      {message ? <div className="rounded-md bg-slate-50 p-3 text-sm font-bold text-slate-700">{message}</div> : null}
    </form>
  );
}
