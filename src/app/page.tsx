import Image from "next/image";
import Link from "next/link";
import { CreditCard, Headphones, ShieldCheck, Truck } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { ProductGrid } from "@/components/product/product-grid";
import { categories, products } from "@/data/catalog";
import { storeConfig } from "@/config/store";

export default function HomePage() {
  const featured = products.filter((product) => product.is_featured).slice(0, 8);
  const best = [...products].sort((a, b) => b.sold_count - a.sold_count).slice(0, 4);

  return (
    <div>
      <section className="bg-white">
        <div className="container-page grid min-h-[560px] items-center gap-8 py-10 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-6">
            <span className="inline-flex rounded-full bg-primary-50 px-4 py-2 text-sm font-black text-primary-700">توصيل سريع ودفع عند الاستلام</span>
            <h1 className="max-w-3xl text-4xl font-black leading-tight text-slate-950 md:text-6xl">
              {storeConfig.name}، تجربة تسوق عربية سهلة من أول نقرة.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              قالب متجر احترافي للمنتجات، السلة، الدفع، حسابات العملاء، ولوحة إدارة كاملة مناسبة لمشاريع العملاء العرب.
            </p>
            <div className="flex flex-wrap gap-3">
              <LinkButton href="/products">تصفح المنتجات</LinkButton>
              <LinkButton href="/admin" variant="outline">لوحة الإدارة</LinkButton>
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-lg bg-slate-100">
            <Image src="https://images.unsplash.com/photo-1607083206968-13611e3d76db?auto=format&fit=crop&w=1200&q=80" alt="تسوق إلكتروني" fill priority className="object-cover" />
          </div>
        </div>
      </section>

      <section className="container-page py-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-950">التصنيفات المميزة</h2>
            <p className="mt-2 text-slate-600">ابدأ من القسم المناسب لاحتياجك.</p>
          </div>
          <Link href="/products" className="font-bold text-primary-700">كل المنتجات</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link key={category.id} href={`/categories/${category.slug}`} className="group relative min-h-44 overflow-hidden rounded-lg bg-slate-900 p-5 text-white">
              <Image src={category.image_url} alt={category.name_ar} fill sizes="33vw" className="object-cover opacity-50 transition group-hover:scale-105" />
              <div className="relative z-10">
                <h3 className="text-xl font-black">{category.name_ar}</h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-white/85">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-black text-slate-950">منتجات مختارة</h2>
          <p className="mt-2 text-slate-600">منتجات جاهزة للعرض والتعديل في لوحة الإدارة.</p>
        </div>
        <ProductGrid products={featured} />
      </section>

      <section className="container-page py-12">
        <div className="rounded-lg bg-slate-950 p-8 text-white md:flex md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-black">خصومات موسمية على المنتجات الأكثر طلبا</h2>
            <p className="mt-2 text-slate-300">استخدم القالب كما هو أو غيّر النصوص والألوان للعميل خلال دقائق.</p>
          </div>
          <LinkButton href="/products?sort=best" className="mt-5 md:mt-0">تسوق العروض</LinkButton>
        </div>
      </section>

      <section className="container-page py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-black text-slate-950">الأكثر مبيعا</h2>
        </div>
        <ProductGrid products={best} />
      </section>

      <section className="container-page grid gap-4 py-12 md:grid-cols-4">
        {[
          { Icon: Truck, title: "شحن سريع", text: "خيارات شحن مرنة داخل المدن." },
          { Icon: ShieldCheck, title: "دفع آمن", text: "دفع عند الاستلام أو بوابات اختبار." },
          { Icon: Headphones, title: "دعم عربي", text: "واجهة ورسائل مناسبة للعملاء العرب." },
          { Icon: CreditCard, title: "جاهز للتوسع", text: "Stripe وPayPal وSupabase." }
        ].map(({ Icon, title, text }) => (
          <div key={String(title)} className="rounded-lg border border-slate-200 bg-white p-5">
            <Icon className="mb-4 size-7 text-primary-700" />
            <h3 className="font-black">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
          </div>
        ))}
      </section>

      <section className="container-page rounded-lg border border-slate-200 bg-white p-8">
        <div className="grid gap-5 md:grid-cols-[1fr_0.9fr] md:items-center">
          <div>
            <h2 className="text-2xl font-black">اشترك في النشرة البريدية</h2>
            <p className="mt-2 text-slate-600">استقبل العروض والتحديثات. في وضع التطوير يتم حفظها كواجهة عرض فقط.</p>
          </div>
          <form className="flex gap-2">
            <input type="email" placeholder="البريد الإلكتروني" className="h-12 flex-1 rounded-md border border-slate-200 px-4" />
            <button className="rounded-md bg-primary-600 px-5 font-bold text-white">اشتراك</button>
          </form>
        </div>
      </section>
    </div>
  );
}
