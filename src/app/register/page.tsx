import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";

export default function RegisterPage() {
  return (
    <div className="container-page py-10">
      <AuthForm mode="register" />
      <p className="mt-4 text-center text-sm text-slate-600">لديك حساب بالفعل؟ <Link href="/login" className="font-bold text-primary-700">تسجيل الدخول</Link></p>
    </div>
  );
}
