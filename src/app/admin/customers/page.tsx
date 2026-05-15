export default function AdminCustomersPage() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <h1 className="text-3xl font-black">العملاء</h1>
      <p className="mt-2 text-slate-600">تعرض هذه الصفحة ملفات profiles من Supabase مع الاسم، الهاتف، الدور، وتاريخ الإنشاء.</p>
      <div className="mt-6 rounded-lg border border-dashed border-slate-300 p-8 text-center text-slate-500">لا توجد بيانات عملاء في وضع العرض المحلي.</div>
    </div>
  );
}
