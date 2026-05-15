import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";

export default function LoginPage() {
  return (
    <div className="container-page py-10">
      <AuthForm mode="login" />
      <p className="mt-4 text-center text-sm text-slate-600">ليس لديك حساب؟ <Link href="/register" className="font-bold text-primary-700">إنشاء حساب</Link></p>
    </div>
  );
}
