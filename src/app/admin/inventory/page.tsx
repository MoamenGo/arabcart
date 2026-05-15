import { AlertTriangle } from "lucide-react";
import { products } from "@/data/catalog";
import { storeConfig } from "@/config/store";

export default function AdminInventoryPage() {
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-black">إدارة المخزون</h1>
      <div className="grid gap-3">
        {products.filter((product) => product.stock_quantity <= storeConfig.lowStockThreshold).map((product) => (
          <div key={product.id} className="flex items-center justify-between rounded-lg border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-center gap-3"><AlertTriangle className="text-amber-600" /><strong>{product.name_ar}</strong></div>
            <span className="font-black">المخزون: {product.stock_quantity}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
