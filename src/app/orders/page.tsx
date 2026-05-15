import { CheckCircle2 } from "lucide-react";

export default async function OrdersPage({ searchParams }: { searchParams: Promise<{ created?: string }> }) {
  const resolvedSearchParams = await searchParams;
  return (
    <div className="container-page py-10">
      {resolvedSearchParams.created ? (
        <div className="mb-6 rounded-lg border border-emerald-200 bg-emerald-50 p-5 text-emerald-800">
          <div className="flex items-center gap-3 font-black"><CheckCircle2 /> تم إنشاء الطلب بنجاح</div>
          <p className="mt-2 text-sm">رقم الطلب: {resolvedSearchParams.created}. ستظهر الطلبات الفعلية من قاعدة Supabase بعد تفعيلها.</p>
        </div>
      ) : null}
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-black">طلباتي</h1>
        <p className="mt-2 text-slate-600">هذه الصفحة جاهزة لعرض طلبات العميل من Supabase مع سياسات RLS المرفقة في ملف قاعدة البيانات.</p>
        <div className="mt-6 rounded-lg border border-dashed border-slate-300 p-8 text-center text-slate-500">لا توجد طلبات محفوظة محليا حاليا.</div>
      </div>
    </div>
  );
}
