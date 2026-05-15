import { AlertTriangle, Banknote, Package, ShoppingBag } from "lucide-react";
import { StatCard } from "@/components/admin/stat-card";
import { products } from "@/data/catalog";
import { formatCurrency } from "@/lib/utils";

export default function AdminPage() {
  const lowStock = products.filter((product) => product.stock_quantity <= 5).length;
  const revenue = products.reduce((sum, product) => sum + (product.sale_price ?? product.price) * Math.min(product.sold_count, 12), 0);

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-3xl font-black">لوحة التحكم</h1>
        <p className="mt-2 text-slate-600">ملخص تجريبي جاهز للربط مع بيانات Supabase الحقيقية.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="إجمالي الطلبات" value="128" icon={<ShoppingBag className="size-5" />} />
        <StatCard label="إجمالي الإيرادات" value={formatCurrency(revenue)} icon={<Banknote className="size-5" />} />
        <StatCard label="طلبات قيد الانتظار" value="17" icon={<Package className="size-5" />} />
        <StatCard label="منتجات منخفضة المخزون" value={String(lowStock)} icon={<AlertTriangle className="size-5" />} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="mb-4 font-black">طلبات حديثة</h2>
          {["AC-58291422", "AC-58291431", "AC-58291446"].map((order, index) => (
            <div key={order} className="flex justify-between border-b border-slate-100 py-3 last:border-0">
              <span className="font-bold">{order}</span>
              <span className="text-sm text-slate-500">{["pending", "processing", "delivered"][index]}</span>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="mb-4 font-black">مؤشر المبيعات</h2>
          <div className="flex h-56 items-end gap-3 border-b border-slate-200">
            {[45, 70, 52, 88, 64, 96, 78].map((height, index) => (
              <div key={index} className="flex flex-1 items-end">
                <div className="w-full rounded-t bg-primary-600" style={{ height: `${height}%` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
