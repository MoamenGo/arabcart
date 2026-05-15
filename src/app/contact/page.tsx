import { storeConfig } from "@/config/store";

export default function ContactPage() {
  return (
    <div className="container-page py-10">
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <form className="grid gap-4 rounded-lg border border-slate-200 bg-white p-6">
          <h1 className="text-3xl font-black">تواصل معنا</h1>
          <input placeholder="الاسم" className="h-12 rounded-md border border-slate-200 px-4" />
          <input placeholder="البريد الإلكتروني" type="email" className="h-12 rounded-md border border-slate-200 px-4" />
          <textarea placeholder="رسالتك" rows={5} className="rounded-md border border-slate-200 p-4" />
          <button className="h-12 rounded-md bg-primary-600 font-bold text-white">إرسال</button>
        </form>
        <aside className="h-fit rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="font-black">معلومات التواصل</h2>
          <div className="mt-4 grid gap-3 text-slate-600">
            <span>{storeConfig.phone}</span>
            <span>{storeConfig.email}</span>
            <span>واتساب: {storeConfig.whatsapp}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
