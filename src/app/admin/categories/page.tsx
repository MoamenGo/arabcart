import { categories } from "@/data/catalog";

export default function AdminCategoriesPage() {
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-black">إدارة التصنيفات</h1>
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <form className="grid gap-3 md:grid-cols-3">
          <input placeholder="اسم التصنيف" className="h-11 rounded-md border border-slate-200 px-3" />
          <input placeholder="الرابط slug" className="h-11 rounded-md border border-slate-200 px-3" />
          <button className="h-11 rounded-md bg-primary-600 font-bold text-white">إضافة</button>
        </form>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {categories.map((category) => (
          <div key={category.id} className="rounded-lg border border-slate-200 bg-white p-4">
            <h2 className="font-black">{category.name_ar}</h2>
            <p className="mt-1 text-sm text-slate-600">{category.description}</p>
            <div className="mt-3 text-xs text-slate-500">/{category.slug}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
