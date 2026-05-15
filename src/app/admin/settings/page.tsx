import { storeConfig } from "@/config/store";

export default function AdminSettingsPage() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <h1 className="text-3xl font-black">إعدادات المتجر</h1>
      <p className="mt-2 text-slate-600">يمكن تخصيص هذه القيم من ملف src/config/store.ts أو نقلها لاحقا لجدول settings.</p>
      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {Object.entries({
          "اسم المتجر": storeConfig.name,
          "نص الشعار": storeConfig.logoText,
          "الهاتف": storeConfig.phone,
          "واتساب": storeConfig.whatsapp,
          "البريد": storeConfig.email,
          "العملة": storeConfig.currency,
          "الشحن": storeConfig.shippingFee
        }).map(([key, value]) => (
          <label key={key} className="grid gap-2 text-sm font-bold">
            {key}
            <input defaultValue={String(value)} className="h-11 rounded-md border border-slate-200 px-3" />
          </label>
        ))}
      </div>
    </div>
  );
}
