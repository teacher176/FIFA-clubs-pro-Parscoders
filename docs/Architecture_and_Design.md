# سند معماری سیستم و طراحی فنی لیگ Pro Clubs

این مستند حاوی جزییات کامل مهندسی، معماری فرانت‌اند و بک‌اند، ساختار دیتابیس رابطه‌ای، نحوه همگام‌سازی با وب‌سرویس EA Sports FC و یکپارچه‌سازی با درگاه‌های پرداخت زرین‌پال و گفتینو است.

---

## ۱. معماری کلی سیستم (System Overview)

پلتفرم لیگ برتر پرو کلابز از ۳ بخش اصلی تشکیل شده است:

```text
┌────────────────────────────────────────────────────────┐
│             اپلیکیشن موبایل (React Native)             │
│   (مشاهده مسابقات، جدول رده‌بندی، بازار نقل و انتقالات) │
└───────────────────────────┬────────────────────────────┘
                            │ (HTTPS REST / WebSockets)
                            ▼
┌────────────────────────────────────────────────────────┐      ┌─────────────────────────────┐
│          بک‌اند و سرور اصلی (Next.js / FastAPI)        │◄────►│ EA Sports FC Clubs API      │
│     (کنترل دسترسی، تراکنش سکه، پردازش قراردادها)       │      │ (استخراج زنده نتایج و آمار) │
└───────────────────────────┬────────────────────────────┘      └─────────────────────────────┘
                            │ (Prisma ORM)
                            ▼
┌────────────────────────────────────────────────────────┐      ┌─────────────────────────────┐
│             دیتابیس اصلی (PostgreSQL)                  │◄────►│ درگاه زرین‌پال و چت گفتینو   │
│  (ذخیره تیم‌ها، پروفایل بازیکنان، سابقه تراکنش‌ها)      │      │ (پرداخت اشتراک و پشتیبانی)  │
└────────────────────────────────────────────────────────┘      └─────────────────────────────┘
```

### ۱.۱. وب‌سایت و پنل ادمین (Frontend Web)
*   **فناوری:** `Next.js 15 (React 19)` به همراه `TypeScript`.
*   **استایلینگ:** `Tailwind CSS v4` به انضمام کامپوننت‌های مدرن و شکیل `Shadcn UI`.
*   **مدیریت وضعیت:** `Zustand` یا `React Context` جهت همگام‌سازی بخش‌های مختلف جدول و سبد خرید.
*   **ویژگی‌ها:** ارائه داشبورد مدیریتی با قابلیت Drag-and-drop برای چیدمان براکت حذفی، فرم‌های ثبت نتایج بازی، تأیید اسکرین‌شات‌ها و گزارش‌گیری مالی.

### ۱.۲. اپلیکیشن موبایل (Mobile App)
*   **فناوری:** `React Native` با شتاب‌دهنده `Expo SDK`.
*   **ناوبری:** `Expo Router` (بر پایه فایل‌سیستم) با طراحی تب‌بار (Tab Bar) سفارشی زیرین مشابه اپلیکیشن FotMob.
*   **اعلان‌ها:** `Expo Push Notifications` جهت مطلع کردن آنی بازیکنان هنگام دریافت پیشنهاد جدید قرارداد از طرف مربیان.

---

## ۲. طراحی پایگاه داده (Database Schema & Relational Models)

پروژه از دیتابیس رابطه‌ای **PostgreSQL** برای حفظ جامعیت داده‌ها (Data Integrity) استفاده می‌کند. در زیر فایل شمای **Prisma ORM** طراحی و ارائه شده است:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

// ۱. مدل کاربر اصلی
model User {
  id           String        @id @default(uuid())
  email        String        @unique
  passwordHash String
  name         String
  role         UserRole      @default(PLAYER) // PLAYER, MANAGER, ADMIN
  isPremium    Boolean       @default(false)
  coins        Int           @default(0)
  createdAt    DateTime      @default(now())
  profile      PlayerProfile?
  managedTeam  Team?         @relation("TeamManager")
}

enum UserRole {
  PLAYER
  MANAGER
  ADMIN
}

// ۲. پروفایل کامل بازیکن (مشابه کارت بازی فیفا)
model PlayerProfile {
  id           String        @id @default(uuid())
  userId       String        @unique
  user         User          @relation(fields: [userId], references: [id])
  position     String        // ST, CAM, CDM, CB, GK
  goals        Int           @default(0)
  assists      Int           @default(0)
  cleanSheets  Int           @default(0)
  rating       Float         @default(6.0)
  weeklyStats  Float[]       // آرایه‌ای از نمرات ۵ بازی اخیر برای نمودار عملکرد
  teamId       String?
  team         Team?         @relation(fields: [teamId], references: [id])
}

// ۳. مدل تیم‌ها و باشگاه‌ها
model Team {
  id        String          @id @default(uuid())
  name      String          @unique
  logo      String          // آدرس تصویر یا اموجی لوگو
  played    Int             @default(0)
  won       Int             @default(0)
  drawn     Int             @default(0)
  lost      Int             @default(0)
  gf        Int             @default(0) // گل‌های زده
  ga        Int             @default(0) // گل‌های خورده
  points    Int             @default(0)
  managerId String?         @unique
  manager   User?           @relation("TeamManager", fields: [managerId], references: [id])
  members   PlayerProfile[]
  trophies  String[]        // لیست قهرمانی‌ها و افتخارات
}

// ۴. مدل مسابقات لیگ
model Match {
  id         String       @id @default(uuid())
  homeId     String
  awayId     String
  homeScore  Int          @default(0)
  awayScore  Int          @default(0)
  played     Boolean      @default(false)
  date       String
  time       String
  screenshot String?      // آدرس اسکرین‌شات بارگذاری شده توسط ادمین برای تایید صحت بازی
  scorers    GoalScorer[]
}

// ۵. مدل گلزن‌های بازی
model GoalScorer {
  id      String @id @default(uuid())
  matchId String
  match   Match  @relation(fields: [matchId], references: [id])
  name    String
  team    String // "home" or "away"
  minute  Int
}

// ۶. مدل قراردادهای ترانسفر چندماهه
model Contract {
  id          String         @id @default(uuid())
  managerTeam String
  playerName  String
  months      Int
  salary      Int            // هزینه قرارداد بر حسب سکه
  status      ContractStatus @default(PENDING) // PENDING, SIGNED, REJECTED
  createdAt   DateTime       @default(now())
}

enum ContractStatus {
  PENDING
  SIGNED
  REJECTED
}
```

---

## ۳. اتصال به وب‌سرویس EA Sports FC Clubs API (تحقیقات گسترده)

یکی از وجوه تمایز این پروژه، قابلیت استخراج زنده آمار مسابقات Pro Clubs از وب‌سرویس رسمی شرکت EA Sports است. طبق تحقیقات ما، شرکت الکترونیک آرتز اطلاعات باشگاه‌ها را بر روی سرورهای خود ذخیره و از طریق اندپوینت‌های غیررسمی زیر منتشر می‌کند:

### ۳.۱. اندپوینت‌های اصلی (FC 26 Clubs API)

تمامی درخواست‌ها به متد `GET` و آدرس پایه‌ی زیر ارسال می‌شوند:
`https://proclubs.ea.com/api/fc/`

1.  **جستجوی کلاب و دریافت شناسه اختصاصی (Club ID Search):**
    *   **آدرس:** `/allTimeLeaderboard/search`
    *   **پارامترها:** `platform` (مثال: `common-gen5` برای نسل نهم، `ps5` یا `xbox-series-xs`) و `clubName` (نام باشگاه).
    *   **نمونه درخواست:**
        ```text
        GET https://proclubs.ea.com/api/fc/allTimeLeaderboard/search?platform=common-gen5&clubName=PerspolisPro
        ```
    *   **خروجی:** بازگرداندن آرایه‌ای از باشگاه‌های منطبق به همراه فیلد فوق‌العاده حیاتی `clubId`.

2.  **دریافت اطلاعات آماری و فصلی کلاب (Seasonal Stats):**
    *   **آدرس:** `/clubs/seasonalStats`
    *   **پارامترها:** `platform` و `clubIds` (شناسه‌های جدا شده با کاما).
    *   **توضیح:** این متد تعداد بردها، مساوی‌ها، باخت‌ها، تفاضل گل و وضعیت حضور تیم در دیویژن‌های مختلف را عینا برمی‌گرداند.

3.  **دریافت لیست بازیکنان و آمارهای فردی (Members Stats):**
    *   **آدرس:** `/members/stats`
    *   **پارامترها:** `platform` و `clubId`.
    *   **خروجی:** برگرداندن نام مستعار بازیکنان، آواتارها، تعداد بازی‌ها، گل‌ها، پاس‌گل‌ها و نمرات فنی در بازی‌های اخیر (عالی برای همگام‌سازی اتوماتیک با کارت‌های بازیکنان در پلتفرم ما!).

4.  **تاریخچه آخرین بازی‌ها (Match History):**
    *   **آدرس:** `/clubs/matches`
    *   **پارامترها:** `platform`، `clubIds` و `matchType` (مقدار `matchType9` برای بازی‌های لیگ و `matchType13` برای جام‌های حذفی).

---

## ۴. یکپارچه‌سازی با درگاه پرداخت زرین‌پال (ZarinPal Integration)

جهت فعال‌سازی اشتراک پرمیوم (Premium) کاربران در ایران، از درگاه امن **زرین‌پال** استفاده می‌شود. فرآیند فنی پرداخت به صورت زیر طراحی شده است:

1.  **ارسال درخواست تراکنش (Request Payment):**
    بک‌اند مبالغ و اطلاعات کاربر را به وب‌سرویس زرین‌پال ارسال کرده و یک `Authority` دریافت می‌کند:
    ```javascript
    // نمونه کد فرضی Node.js
    const response = await fetch("https://api.zarinpal.com/pg/v4/payment/request.json", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        merchant_id: process.env.ZARINPAL_MERCHANT_ID,
        amount: 490000, // مبلغ به ریال (۴۹,۰۰۰ تومان)
        callback_url: "https://yourdomain.com/api/payment/verify",
        description: "خرید اشتراک طلایی لیگ Pro Clubs"
      })
    });
    const data = await response.json();
    if (data.data.code === 100) {
      // هدایت کاربر به درگاه بانکی زرین‌پال
      res.redirect(`https://www.zarinpal.com/pg/StartPay/${data.data.authority}`);
    }
    ```

2.  **تأیید تراکنش در Callback:**
    پس از بازگشت کاربر از بانک، صحت تراکنش بررسی می‌شود:
    ```javascript
    const verifyResponse = await fetch("https://api.zarinpal.com/pg/v4/payment/verify.json", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        merchant_id: process.env.ZARINPAL_MERCHANT_ID,
        amount: 490000,
        authority: req.query.Authority
      })
    });
    const verifyData = await verifyResponse.json();
    if (verifyData.data.code === 100) {
      // پرداخت موفقیت‌آمیز بود -> ارتقای اکانت کاربر به Premium در دیتابیس
      await prisma.user.update({
        where: { id: userId },
        data: { isPremium: true, coins: { increment: 1000 } }
      });
    }
    ```

---

## ۵. یکپارچه‌سازی چت زنده گفتینو (Goftegu Widget Integration)

برای راحتی ارتباط بازیکنان و مربیان با ادمین‌های لیگ، افزونه **گفتینو** عینا در نسخه وب و اپلیکیشن ادغام شده است. کد جاوا اسکریپت زیر در لایه اصلی هد وب‌سایت (`index.html`) لود می‌شود:

```javascript
// اسکریپت بارگذاری اتوماتیک چت گفتینو در لایه اصلی
window.goftino_id = "YOUR_GOFTINO_ID";
(function(){
  var d=document,g=d.createElement("script"),s=d.getElementsByTagName("script")[0];
  g.type="text/javascript";g.async=true;g.src="https://widget.goftino.com/widget/"+window.goftino_id;
  s.parentNode.insertBefore(g,s);
})();
```

در نسخه شبیه‌ساز ما، یک گفتینوی بومی کاملا پویا و واکنشی تعبیه شده است تا کاربران بدون نیاز به توکن‌های خارجی بتوانند بلافاصله تعامل و چت با ربات پشتیبان لیگ را تجربه کنند.
