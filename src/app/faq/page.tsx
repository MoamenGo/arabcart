const faqs = [
  ["هل يمكن تشغيل المتجر مجانا؟", "نعم، يعمل محليا بدون حسابات مدفوعة، ويمكن نشره على Vercel وربطه بخطة Supabase المجانية."],
  ["هل الدفع عند الاستلام يعمل؟", "نعم، وهو طريقة الدفع الافتراضية في وضع العرض."],
  ["هل يدعم المتجر Stripe وPayPal؟", "نعم، المسارات جاهزة للاختبار عند إضافة مفاتيح Stripe Test وPayPal Sandbox."],
  ["هل يمكن تغيير الهوية؟", "نعم، غيّر ملف إعدادات المتجر والنصوص والألوان بسهولة."]
];

export default function FaqPage() {
  return (
    <div className="container-page py-10">
      <h1 className="mb-6 text-3xl font-black">الأسئلة الشائعة</h1>
      <div className="grid gap-3">
        {faqs.map(([question, answer]) => (
          <details key={question} className="rounded-lg border border-slate-200 bg-white p-5">
            <summary className="cursor-pointer font-black">{question}</summary>
            <p className="mt-3 leading-7 text-slate-600">{answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
