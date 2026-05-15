import Image from "next/image";
import { categories, products } from "@/data/catalog";
import { formatCurrency } from "@/lib/utils";

export default function AdminProductsPage() {
  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-3xl font-black">إدارة المنتجات</h1>
        <p className="mt-2 text-slate-600">النموذج التالي يوضح حقول الإنشاء والتعديل، والجدول يعرض بيانات البذور.</p>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="mb-4 font-black">إضافة منتج</h2>
        <form className="grid gap-3 md:grid-cols-2">
          <input placeholder="اسم المنتج" className="h-11 rounded-md border border-slate-200 px-3" />
          <input placeholder="SKU" className="h-11 rounded-md border border-slate-200 px-3" />
          <input placeholder="السعر" type="number" className="h-11 rounded-md border border-slate-200 px-3" />
          <input placeholder="سعر التخفيض" type="number" className="h-11 rounded-md border border-slate-200 px-3" />
          <input placeholder="المخزون" type="number" className="h-11 rounded-md border border-slate-200 px-3" />
          <select className="h-11 rounded-md border border-slate-200 px-3">
            {categories.map((category) => <option key={category.id}>{category.name_ar}</option>)}
          </select>
          <textarea placeholder="وصف المنتج" className="rounded-md border border-slate-200 p-3 md:col-span-2" />
          <button className="h-11 rounded-md bg-primary-600 font-bold text-white md:col-span-2">حفظ المنتج</button>
        </form>
      </div>
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-slate-50 text-right">
            <tr><th className="p-3">المنتج</th><th className="p-3">السعر</th><th className="p-3">المخزون</th><th className="p-3">الحالة</th><th className="p-3">إجراءات</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.slice(0, 10).map((product) => (
              <tr key={product.id}>
                <td className="p-3"><div className="flex items-center gap-3"><Image src={product.image_url} alt={product.name_ar} width={44} height={44} className="rounded object-cover" /> <strong>{product.name_ar}</strong></div></td>
                <td className="p-3">{formatCurrency(product.sale_price ?? product.price)}</td>
                <td className="p-3">{product.stock_quantity}</td>
                <td className="p-3">{product.is_active ? "نشط" : "غير نشط"}</td>
                <td className="p-3"><button className="font-bold text-primary-700">تعديل</button> <button className="mr-3 font-bold text-rose-600">حذف</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
