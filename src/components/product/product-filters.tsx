import { categories } from "@/data/catalog";

export function ProductFilters({ currentCategory }: { currentCategory?: string }) {
  return (
    <aside className="rounded-lg border border-slate-200 bg-white p-4">
      <form className="grid gap-4" action="/products">
        <div>
          <label className="mb-2 block text-sm font-black">التصنيف</label>
          <select name="category" defaultValue={currentCategory ?? ""} className="h-11 w-full rounded-md border border-slate-200 bg-white px-3">
            <option value="">كل التصنيفات</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name_ar}</option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="mb-2 block text-sm font-black">من سعر</label>
            <input name="min" type="number" min="0" className="h-11 w-full rounded-md border border-slate-200 px-3" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-black">إلى سعر</label>
            <input name="max" type="number" min="0" className="h-11 w-full rounded-md border border-slate-200 px-3" />
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm font-bold">
          <input name="available" type="checkbox" className="size-4 accent-primary-600" />
          المتوفر فقط
        </label>
        <div>
          <label className="mb-2 block text-sm font-black">الترتيب</label>
          <select name="sort" className="h-11 w-full rounded-md border border-slate-200 bg-white px-3">
            <option value="newest">الأحدث</option>
            <option value="price-asc">السعر من الأقل للأعلى</option>
            <option value="price-desc">السعر من الأعلى للأقل</option>
            <option value="best">الأكثر مبيعا</option>
          </select>
        </div>
        <button className="h-11 rounded-md bg-slate-900 font-bold text-white">تطبيق الفلاتر</button>
      </form>
    </aside>
  );
}
