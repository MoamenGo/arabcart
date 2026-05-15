import { LinkButton } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page py-20 text-center">
      <h1 className="text-4xl font-black">الصفحة غير موجودة</h1>
      <p className="mt-3 text-slate-600">الرابط الذي تحاول فتحه غير متاح.</p>
      <LinkButton href="/" className="mt-6">العودة للرئيسية</LinkButton>
    </div>
  );
}
