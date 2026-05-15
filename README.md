# ArabCart — متجر إلكتروني عربي كامل

قالب متجر إلكتروني عربي RTL مبني بـ Next.js App Router وTypeScript وTailwind CSS، مع Supabase للقاعدة والمصادقة، ودفع Stripe Test وPayPal Sandbox، ودفع عند الاستلام يعمل بدون حسابات خارجية.

## English Summary
ArabCart is a reusable Arabic-first e-commerce template for freelance client work. It includes storefront pages, catalog filters, product details, localStorage cart, checkout, Supabase-ready auth/database schema, admin dashboard screens, payment routes, mock email fallback, seed data, and deployment notes for Vercel Hobby + Supabase Free.

## التشغيل المحلي

```bash
npm install
cp .env.example .env.local
npm run dev
```

افتح `http://localhost:3000`.

يعمل وضع العرض بدون Supabase أو Stripe أو PayPal. طريقة الدفع عند الاستلام هي الخيار الافتراضي، والإيميلات يتم تسجيلها في الطرفية إذا لم تضف SMTP.

## متغيرات البيئة المطلوبة

انسخ `.env.example` إلى `.env.local` ثم أضف ما تحتاجه:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `PAYPAL_CLIENT_ID`
- `PAYPAL_CLIENT_SECRET`
- `PAYPAL_MODE=sandbox`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
- `EMAIL_FROM`, `ADMIN_EMAIL`

## إعداد Supabase

1. أنشئ مشروع Supabase مجاني.
2. افتح SQL Editor.
3. شغّل `supabase/schema.sql`.
4. شغّل `supabase/seed.sql`.
5. انسخ رابط المشروع وAnon Key إلى `.env.local`.
6. انسخ Service Role Key للخادم فقط ولا تعرضه في المتصفح.

### إنشاء مدير

بعد إنشاء مستخدم من صفحة التسجيل، نفّذ في Supabase:

```sql
update public.profiles
set role = 'admin'
where id = 'USER_UUID_HERE';
```

حسابات مقترحة للتجربة:

- Admin: `admin@arabcart.test` بكلمة مرور قوية، ثم عدّل الدور إلى `admin`.
- Customer: `customer@arabcart.test` بكلمة مرور قوية.

## الدفع

### Cash on Delivery

يعمل مباشرة من صفحة `/checkout` ويُنشئ الطلب عبر `/api/orders`. عند تفعيل Supabase، يتم حفظ الطلب والعناصر.

### Stripe Test Mode

أضف مفاتيح Stripe Test:

- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_WEBHOOK_SECRET`

استخدم بطاقة الاختبار `4242 4242 4242 4242` مع أي تاريخ مستقبلي وCVC تجريبي.

### PayPal Sandbox

أضف:

- `PAYPAL_CLIENT_ID`
- `PAYPAL_CLIENT_SECRET`
- `PAYPAL_MODE=sandbox`

المسار `/api/payments/paypal` جاهز كبنية أولية، ويمكن توسيعه بخطوتي create/capture حسب حساب العميل.

## النشر المجاني

### Vercel

1. ارفع المشروع إلى GitHub.
2. افتح Vercel واختر New Project.
3. أضف متغيرات البيئة من `.env.example`.
4. اترك Build Command الافتراضي `next build`.
5. انشر على خطة Hobby.

### Supabase

استخدم الخطة المجانية للقاعدة والمصادقة والتخزين. عند استخدام الصور الخاصة بالعميل، أنشئ Bucket مثل `product-images` واضبط سياسات القراءة العامة أو التوقيعات الخاصة حسب الحاجة.

## التخصيص للعملاء

عدّل `src/config/store.ts` لتغيير:

- اسم المتجر
- نص الشعار
- الهاتف وواتساب والبريد
- العملة
- رسوم الشحن
- روابط السوشيال
- اللون الأساسي في Tailwind

## الصفحات والميزات

- الرئيسية
- قائمة المنتجات مع فلاتر
- صفحة التصنيف
- البحث
- تفاصيل المنتج
- السلة مع localStorage
- الدفع والتحقق بـ Zod
- الدخول والتسجيل عبر Supabase عند تفعيل المفاتيح
- حساب المستخدم وطلباته
- لوحة إدارة: ملخص، منتجات، تصنيفات، طلبات، عملاء، مخزون، إعدادات
- صفحات: من نحن، تواصل، FAQ، الخصوصية، الشروط
- Sitemap وRobots

## ملاحظات إنتاجية

- اربط صفحات الإدارة بقراءات Supabase الفعلية قبل تسليم متجر حي.
- فعّل حماية `/admin` اعتمادا على جلسة Supabase والدور `admin`.
- أضف Webhook Stripe لتحديث `payment_status` وتقليل المخزون بعد الدفع المؤكد.
- أضف تكامل PayPal create/capture الكامل عند حاجة العميل.
- راجع سياسات RLS حسب نموذج العمل النهائي.
