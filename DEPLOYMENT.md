# دليل النشر السريع

## Vercel Hobby

1. اربط المستودع بـ Vercel.
2. أضف متغيرات البيئة في Project Settings.
3. تأكد من `NEXT_PUBLIC_SITE_URL` بعنوان النطاق النهائي.
4. انشر المشروع.

## Supabase Free

1. شغّل `supabase/schema.sql`.
2. شغّل `supabase/seed.sql`.
3. فعّل Email Auth من Authentication > Providers.
4. أنشئ مستخدم مدير ثم حدّث دوره إلى `admin`.

## فحص ما قبل التسليم

- تصفح المنتجات.
- أضف منتجا للسلة.
- أكمل طلب دفع عند الاستلام.
- جرّب التسجيل والدخول بعد إضافة مفاتيح Supabase.
- افتح `/admin` وراجع المنتجات والمخزون.
- جرّب Stripe Test بعد إضافة مفاتيحه.
- راجع رسائل البريد في الطرفية أو SMTP.
