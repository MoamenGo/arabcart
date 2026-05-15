import Link from "next/link";
import type { ReactNode } from "react";
import { BarChart3, Boxes, LayoutDashboard, Package, Settings, ShoppingBag, Users } from "lucide-react";

const links = [
  { href: "/admin", Icon: LayoutDashboard, label: "نظرة عامة" },
  { href: "/admin/products", Icon: Package, label: "المنتجات" },
  { href: "/admin/categories", Icon: Boxes, label: "التصنيفات" },
  { href: "/admin/orders", Icon: ShoppingBag, label: "الطلبات" },
  { href: "/admin/customers", Icon: Users, label: "العملاء" },
  { href: "/admin/inventory", Icon: BarChart3, label: "المخزون" },
  { href: "/admin/settings", Icon: Settings, label: "الإعدادات" }
];

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="container-page grid gap-6 py-8 lg:grid-cols-[240px_1fr]">
      <aside className="h-fit rounded-lg border border-slate-200 bg-white p-3">
        <div className="px-3 py-3 text-lg font-black">إدارة ArabCart</div>
        <nav className="grid gap-1">
          {links.map(({ href, Icon, label }) => (
            <Link key={href} href={href} className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100">
              <Icon className="size-4" />
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <section>{children}</section>
    </div>
  );
}
