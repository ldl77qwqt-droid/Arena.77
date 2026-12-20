# 24HOURS — استبدال الواجهة الافتتاحية

## المطلوب تنفيذه

نفّذ التعديلات التالية في موقع **24HOURS**:

1. إزالة الواجهة الافتتاحية السابقة بالكامل، بما يشمل المكوّنات والعناصر والأنماط الخاصة بها، حتى لا تظهر مرة أخرى.
2. إزالة المكعب الشفاف الكبير والإطار المتقطع والخلفية الشفافة والمساحة الفارغة التابعة لها إذا كانت جزءاً من الواجهة القديمة.
3. اعتماد مكوّن `SplashIntro` الموجود في هذا الملف كواجهة افتتاحية جديدة بدلاً من الواجهة السابقة.
4. عدم عرض الواجهة القديمة والجديدة معاً. يجب أن تكون `SplashIntro` هي شاشة البداية الوحيدة.
5. وضع المكوّن في مكان مناسب ضمن تخطيط الموقع، بحيث يظهر فوق المحتوى عند بداية الجلسة ثم يختفي تلقائياً.
6. الحفاظ على الصفحة الرئيسية وبقية أقسام الموقع ومحتوياتها وترتيبها وتصميمها دون تغييرات غير مطلوبة.
7. التأكد من عمل الواجهة على الهاتف والكمبيوتر، وعدم ترك مساحة فارغة بعد اختفائها.

## طريقة الدمج

- احفظ كود المكوّن أدناه باسم `SplashIntro.tsx` داخل مجلد `components`.
- استورد المكوّن في تخطيط الموقع أو الصفحة التي تُعرض عند بدء الموقع، ثم أضف `<SplashIntro />` مرة واحدة فقط.
- احذف استيراد واستخدام مكوّن الواجهة الافتتاحية القديمة من مكان عرضه. لا تحذف الصفحة الرئيسية نفسها.
- إذا كان هناك شعار شفاف للموقع، مرّر مساره إلى `logoSrc`، مثال: `<SplashIntro logoSrc="/24hours-logo.png" />`.
- لا تغيّر أي صفحة أخرى أو وظائف أخرى خارج نطاق استبدال شاشة البداية وإزالة عناصر الواجهة القديمة المرتبطة بها.

## كود المكوّن الجديد

```tsx
"use client";

import { useEffect, useState } from "react";
import { Cinzel } from "next/font/google";

const brandSerif = Cinzel({
  subsets: ["latin"],
  weight: ["600", "700"],
});

interface SplashIntroProps {
  /** Optional transparent logo image, e.g. "/24hours-logo.png" */
  logoSrc?: string;
  /** Time before the splash starts fading, in milliseconds */
  durationMs?: number;
  /** Show only once per browser session */
  oncePerSession?: boolean;
}

export default function SplashIntro({
  logoSrc,
  durationMs = 1400,
  oncePerSession = true,
}: SplashIntroProps) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const key = "splash_24hours_seen";

    if (oncePerSession) {
      try {
        if (sessionStorage.getItem(key) === "1") {
          setVisible(false);
          return;
        }
        sessionStorage.setItem(key, "1");
      } catch {
        // Continue showing the splash if sessionStorage is unavailable.
      }
    }

    const fadeTimer = window.setTimeout(
      () => setFading(true),
      durationMs
    );
    const hideTimer = window.setTimeout(
      () => setVisible(false),
      durationMs + 450
    );

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [durationMs, oncePerSession]);

  if (!visible) return null;

  const dismiss = () => {
    setFading(true);
    window.setTimeout(() => setVisible(false), 250);
  };

  return (
    <div
      aria-hidden="true"
      onClick={dismiss}
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black transition-opacity duration-500 ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center px-6">
        {logoSrc ? (
          <img
            src={logoSrc}
            alt="24HOURS"
            className="h-auto w-64 max-w-[80vw] select-none object-contain"
          />
        ) : (
          <span
            className={`${brandSerif.className} select-none text-4xl tracking-[0.14em] text-white sm:text-5xl`}
          >
            24HOURS
          </span>
        )}
      </div>
    </div>
  );
}
```
