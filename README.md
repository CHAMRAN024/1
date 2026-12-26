# CHAMRAN — Starter Website

نسخه آغازین رابط کاربری حلقه شهید چمران با React، Vite، TypeScript و تم سبز یشمی/طلایی.

## پیش‌نیاز
- Node.js نسخه LTS
- VS Code (پیشنهادی)

## اجرا
1. این ZIP را استخراج کنید.
2. پوشه پروژه را در VS Code باز کنید.
3. از منوی Terminal → New Terminal اجرا کنید:

```bash
npm install
npm run dev
```

4. آدرس محلی که Vite در ترمینال نشان می‌دهد را باز کنید.

برای ساخت نسخه انتشار:
```bash
npm run build
```

## قراردادن فایل‌های رسانه‌ای
- تصاویر را در `public/assets/images/` قرار دهید.
- پنج ویدئو را در `public/assets/videos-ready/` قرار دهید:
  - `hero-intro.mp4`
  - `islamic-world.mp4`
  - `knowledge-library.mp4`
  - `golden-core.mp4`
  - `chamran-tribute.mp4`

## اتصال Supabase
1. از `.env.example` یک کپی با نام `.env.local` بسازید.
2. URL پروژه و کلید anon/publishable را وارد کنید.
3. هرگز `service_role` یا کلید محرمانه را در متغیرهای `VITE_` یا کد frontend قرار ندهید.

در حال حاضر صفحه ورود نمایشی است و عملیات احراز هویت انجام نمی‌دهد. پنل مدیر، کتابخانه خصوصی، اعضا، تقویم و اطلاعیه‌ها نیز پوسته اولیه‌اند. قبل از استفاده واقعی باید Supabase Auth، Edge Functions، Storage و RLS کامل و آزمایش شوند.

## انتشار GitHub Pages
در `vite.config.ts` مقدار `base` روی `/chamran/` تنظیم شده و برنامه از HashRouter استفاده می‌کند. نام مخزن GitHub باید `chamran` باشد. برای انتشار، workflow مناسب GitHub Actions اضافه کنید یا از تنظیمات Pages و راهنمای رسمی Vite استفاده کنید.

## امنیت
- این نسخه هنوز برای استفاده با داده واقعی اعضا آماده نیست.
- هیچ ثبت‌نام عمومی پیاده‌سازی نشده است.
- دسترسی مدیر نباید صرفاً با مخفی‌کردن دکمه یا مسیر کنترل شود.
- تمام جدول‌ها و bucketهای خصوصی باید با RLS و Storage policies سمت Supabase محافظت شوند.
- کلید Service Role فقط در Edge Function secrets نگهداری شود.
