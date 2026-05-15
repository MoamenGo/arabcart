import { formatCurrency } from "@/lib/utils";

const statuses = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled", "refunded"];

export default function AdminOrdersPage() {
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-black">إدارة الطلبات</h1>
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <div className="grid gap-3 md:grid-cols-3">
          <input placeholder="بحث برقم الطلب أو العميل" className="h-11 rounded-md border border-slate-200 px-3" />
          <select className="h-11 rounded-md border border-slate-200 px-3">{statuses.map((status) => <option key={status}>{status}</option>)}</select>
          <button className="rounded-md bg-slate-900 font-bold text-white">بحث</button>
        </div>
      </div>
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-slate-50 text-right"><tr><th className="p-3">الطلب</th><th className="p-3">العميل</th><th className="p-3">الدفع</th><th className="p-3">الإجمالي</th><th className="p-3">الحالة</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {["AC-58291422", "AC-58291431", "AC-58291446"].map((order, index) => (
              <tr key={order}><td className="p-3 font-bold">{order}</td><td className="p-3">عميل تجريبي</td><td className="p-3">الدفع عند الاستلام</td><td className="p-3">{formatCurrency(1299 + index * 350)}</td><td className="p-3"><select className="rounded border border-slate-200 p-2">{statuses.map((status) => <option key={status}>{status}</option>)}</select></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
