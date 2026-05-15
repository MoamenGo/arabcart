import Link from "next/link";
import { UserRound } from "lucide-react";
import { LinkButton } from "@/components/ui/button";

export default function AccountPage() {
  return (
    <div className="container-page py-10">
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-4">
          <div className="grid size-14 place-items-center rounded-full bg-primary-50 text-primary-700"><UserRound /></div>
          <div>
            <h1 className="text-2xl font-black">حسابي</h1>
            <p className="text-slate-600">في وضع العرض تظهر هذه الصفحة كمنطقة حساب جاهزة للربط مع Supabase Auth.</p>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <Link href="/orders" className="rounded-lg border border-slate-200 p-4 font-bold hover:border-primary-600">طلباتي</Link>
          <Link href="/checkout" className="rounded-lg border border-slate-200 p-4 font-bold hover:border-primary-600">إتمام طلب جديد</Link>
          <Link href="/admin" className="rounded-lg border border-slate-200 p-4 font-bold hover:border-primary-600">لوحة الإدارة</Link>
        </div>
        <div className="mt-6 flex gap-3">
          <LinkButton href="/login">تسجيل الدخول</LinkButton>
          <LinkButton href="/register" variant="outline">إنشاء حساب</LinkButton>
        </div>
      </div>
    </div>
  );
}
