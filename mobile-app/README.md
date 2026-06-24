# اپلیکیشن موبایل لیگ پرو کلابز (React Native & Expo)

این پوشه حاوی الگو، ساختار و کدهای پایه اپلیکیشن موبایل پلتفرم لیگ پرو کلابز است که عینا با الهام از طراحی اپلیکیشن **FotMob** پیاده‌سازی شده است.

---

## 📱 تکنولوژی‌های کلیدی

1.  **React Native & Expo SDK 51/52:** چارچوب برتر دنیا برای ساخت اپلیکیشن‌های بومی بدون دردسرهای کامپایل جاوا و آبجکتیو سی.
2.  **Expo Router (v3):** مدیریت مسیرها بر اساس پوشه‌ها (File-system routing) عینا مشابه Next.js که سازماندهی تب‌ها و صفحات داخلی را بسیار ساده‌تر می‌کند.
3.  **NativeWind (Tailwind CSS for React Native):** استایل‌دهی سریع صفحات با استفاده از کدهای کوتاه کلاس‌های Tailwind بر روی لایه‌های Native.
4.  **Expo Push Notifications:** برای ارسال پیام لرزشی و اطلاع‌رسانی آنی بازیکنان هنگام نقل و انتقال یا اخبار فوری.

---

## 🧭 ساختار منوها و صفحات (Navigation Hierarchy)

ساختار اپلیکیشن به صورت تب‌بار (Tab Navigation) در زیر گوشی قرار دارد:

```text
app/
├── (tabs)/                # تب‌های اصلی اپلیکیشن
│   ├── index.tsx         # تب خانه و آخرین اخبار (News)
│   ├── matches.tsx       # تب مسابقات و نتایج زنده (Matches)
│   ├── standings.tsx     # تب جدول رده‌بندی لیگ برتر
│   ├── bracket.tsx       # تب براکت درختی حذفی جام‌ها
│   └── shop.tsx          # تب فروشگاه سکه و افزایش مهارت
├── player/
│   └── [id].tsx          # صفحه جزئیات بازیکن و نمودار عملکرد فنی
├── team/
│   └── [id].tsx          # صفحه جزئیات باشگاه، لیست ترکیب و تالار افتخارات
├── _layout.tsx           # روت ناوبری اصلی اپلیکیشن
└── premium-modal.tsx     # درگاه پاپ‌آپ پرداخت زرین‌پال
```

---

## 🛠️ نحوه راه‌اندازی و اجرای اپلیکیشن موبایل

برای اجرای اپلیکیشن بر روی گوشی خود یا شبیه‌سازهای اندروید و iOS مراحل زیر را دنبال کنید:

1.  **نصب وابستگی‌ها:**
    وارد پوشه شوید و پکیج‌ها را نصب کنید:
    ```bash
    cd mobile-app
    npm install
    ```

2.  **اجرای سرور توسعه Expo CLI:**
    دستور زیر را وارد کنید تا سرور به همراه کد QR برای شما ظاهر شود:
    ```bash
    npx expo start
    ```

3.  **اجرا روی گوشی واقعی:**
    *   اپلیکیشن رایگان **Expo Go** را روی گوشی آیفون یا اندروید خود نصب کنید.
    *   دوربین گوشی (یا برنامه Expo Go) را باز کرده و کد QR روی مانیتور را اسکن کنید.
    *   اپلیکیشن لود شده و می‌توانید آن را مستقیما تست کنید!

---

## 🔔 سیستم اعلان‌های لحظه‌ای (Push Notifications)

هنگامی که مربی یک پیشنهاد ترانسفر به بازیکن ارسال می‌کند، سرور متد زیر را فراخوانی می‌کند:

```typescript
import * as Notifications from 'expo-notifications';

async function sendTransferNotification(expoPushToken: string, teamName: string, salary: number) {
  const message = {
    to: expoPushToken,
    sound: 'default',
    title: '📜 پیشنهاد جدید قرارداد پرو کلابز!',
    body: `باشگاه ${teamName} پیشنهادی به ارزش ${salary} سکه برای شما ارسال کرده است. برای قبول یا رد روی این اعلان کلیک کنید.`,
    data: { screen: 'contracts' },
  };

  await fetch('https://exp.host/--/api/v2/push/send', {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Accept-encoding': 'gzip, deflate',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(message),
  });
}
```
این امر باعث افزایش جذابیت مسابقات و حس حرفه‌ای بودن در مربیان و بازیکنان می‌شود.
