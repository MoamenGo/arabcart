import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { categories } from "@/data/catalog";
import { storeConfig } from "@/config/store";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="container-page grid gap-8 py-10 md:grid-cols-4">
        <div className="space-y-3">
          <div className="text-xl font-black text-slate-950">{storeConfig.logoText}</div>
          <p className="text-sm leading-7 text-slate-600">{storeConfig.tagline}</p>
        </div>
        <div>
          <h3 className="mb-3 font-black">روابط مهمة</h3>
          <div className="grid gap-2 text-sm text-slate-600">
            <Link href="/about">من نحن</Link>
            <Link href="/contact">تواصل معنا</Link>
            <Link href="/privacy">سياسة الخصوصية</Link>
            <Link href="/terms">الشروط والأحكام</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-3 font-black">التصنيفات</h3>
          <div className="grid gap-2 text-sm text-slate-600">
            {categories.slice(0, 5).map((category) => (
              <Link key={category.id} href={`/categories/${category.slug}`}>
                {category.name_ar}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-3 font-black">تواصل معنا</h3>
          <div className="grid gap-3 text-sm text-slate-600">
            <span className="flex items-center gap-2"><Phone className="size-4" />{storeConfig.phone}</span>
            <span className="flex items-center gap-2"><Mail className="size-4" />{storeConfig.email}</span>
            <span className="flex items-center gap-2"><MapPin className="size-4" />القاهرة، مصر</span>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-sm text-slate-500">© 2026 ArabCart. جميع الحقوق محفوظة.</div>
    </footer>
  );
}
