# راهنمای جامع و گام‌به‌گام طراحی و توسعه پلتفرم Pro Clubs با فریم‌ورک فلاتر (Flutter)

این سند حاوی معماری فنی، ساختار پوشه‌بندی استاندارد، جزییات همگام‌سازی وب‌سرویس‌ها، طراحی واسط کاربری (UI) و راهنمای پیاده‌سازی گام‌به‌گام پلتفرم جامع همراه لیگ **Pro Clubs** (بازی FIFA / FC) با فریم‌ورک فلاتر (دارت) بر اساس آخرین متدهای روز دنیا در سال ۲۰۲۶ است.

---

## ۱. معماری و انتخاب پشته تکنولوژی فلاتر (Architecture & Tech Stack)

فلاتر به دلیل توانایی کامپایل بومی به زبان‌های بومی سیستم‌عامل (AOT)، بهترین گزینه برای ارائه کارایی نرم و انیمیشن‌های روان ۶۰ فریم بر ثانیه در ساخت اپلیکیشن‌هایی با داده‌های متراکم ورزشی (مانند FotMob) است.

```text
┌────────────────────────────────────────────────────────┐
│               لایه آراستگی و نما (UI/Views)            │
│   (طراحی صفحات با Widgetهای سفارشی، تم تاریک/روشن)      │
└───────────────────────────┬────────────────────────────┘
                            │ (Events/States)
                            ▼
┌────────────────────────────────────────────────────────┐
│             مدیریت وضعیت (BLoC / Riverpod)             │
│   (جداسازی کامل منطق تجاری از رابط کاربری - Reactive)  │
└───────────────────────────┬────────────────────────────┘
                            │ (Data Stream)
                            ▼
┌────────────────────────────────────────────────────────┐
│            لایه مخزن داده‌ها (Repositories)             │
│  (مدیریت همزمان حافظه محلی و وب‌سرویس‌های آنلاین API)    │
└─────────────┬───────────────────────────┬──────────────┘
              │                           │
              ▼                           ▼
┌───────────────────────────┐   ┌───────────────────────────┐
│     محلی (Local Cache)    │   │  سرور آنلاین (Remote)     │
│   (Hive / Secure Storage) │   │    (Dio HTTP / Websocket) │
└───────────────────────────┘   └───────────────────────────┘
```

### ۱.۱. کتابخانه‌ها و پکیج‌های کلیدی دارت (Key Packages)
*   **مدیریت وضعیت (State Management):** پکیج `flutter_bloc` به انضمام `freezed` برای تولید کدهای تغییر وضعیت ایمن (Type-safe). برای پروژه‌های با پیچیدگی متوسط رو به بالا، BLoC استانداردترین الگو برای شبیه‌سازی دقیق رویدادهای بازی است.
*   **اتصالات شبکه (HTTP Client):** پکیج `dio` به همراه `retrofit` جهت انجام ریکوئست‌های بهینه‌سازی شده، مدیریت کش شبکه (Dio Cache Interceptor) و تمدید خودکار توکن‌های منقضی شده.
*   **پایگاه داده محلی (Local Cache):** پکیج فوق‌العاده سریع `hive` یا `isar` برای ذخیره اطلاعات مسابقات، جدول رده‌بندی و ترانسفرها به صورت آفلاین جهت بارگذاری سریع (Offline-first).
*   **نمودارهای پیشرفته پویا:** پکیج `fl_chart` جهت رسم نمودار خطی و رادار چارت برای نمرات فنی بازیکنان در مسابقات اخیر.
*   **پرداخت و درگاه بانکی:** پکیج `zarinpal_flutter` یا ارتباط مستقیم از طریق وب‌ویو با استفاده از پکیج `flutter_inappwebview`.
*   **ابزار چت پشتیبانی زنده:** پکیج `flutter_inappwebview` جهت تعبیه بدون درز ویجت چت آنلاین گفتینو (Goftino) در صفحات تنظیمات اپلیکیشن.

---

## ۲. ساختار پوشه‌بندی مهندسی فلاتر (Feature-First Directory Structure)

بهترین متدولوژی در فلاتر برای پروژه‌های مقیاس‌پذیر، ساختاربندی بر پایه **ویژگی (Feature-First)** است. این ساختار توسعه همزمان تیم‌ها روی بخش‌های مختلف بدون تداخل فایل‌ها را تضمین می‌کند:

```text
lib/
├── main.dart                      # نقطه ورود و راه‌اندازی اولیه اپلیکیشن فلاتر
├── app.dart                       # ویجت روت اصلی و پیکربندی تم‌ها و زبان‌ها
├── core/                          # ابزارهای مشترک کل سیستم
│   ├── theme/                     # کدهای مربوط به تم‌های دارک و لایت (فوت‌ماب)
│   ├── network/                   # تنظیمات Dio، اینترسپتورها و کلاینت اصلی
│   ├── utils/                     # توابع کمکی فارسی، تاریخ جلالی و فونت‌ها
│   └── constants/                 # رنگ‌های امولد، متون ثابت و کلیدهای API
├── data/                          # لایه داده‌های خام سیستم (کلاس‌های مدل و شبکه)
│   ├── models/                    # کلاس‌های مدل (User, Match, Team, Player, Contract)
│   └── datasources/               # منابع داده‌های لوکال (Hive) و ریموت (Retrofit)
├── domain/                        # لایه منطق تجاری خالص (انتزاعی)
│   ├── repositories/              # اینترفیس‌های مخازن داده
│   └── usecases/                  # سناریوهای کاربری (مثال: ثبت‌نام، پذیرش قرارداد)
└── presentation/                  # لایه نما و رابط کاربری (UI)
    ├── widgets/                   # ویجت‌های عمومی و سفارشی (کارت بازیکن، دکمه طلایی)
    └── features/                  # بخش‌های اصلی اپلیکیشن (مشابه صفحات فوت‌ماب)
        ├── news/                  # بخش اخبار و ویدیوها (BLoC + View + Widgets)
        ├── matches/               # بخش برنامه‌ها و نتایج مسابقات به همراه جزئیات بازی
        ├── standings/             # بخش جداول دیویژن‌های مختلف و رده‌بندی لیگ
        ├── bracket/               # بخش ساخت درختی جام‌های حذفی رمضان و سوپرکاپ
        ├── team_profile/          # پروفایل کامل باشگاه و ترکیب اعضا
        ├── player_profile/        # کارنامه بازیکن و نمودار روندی نمرات فنی
        ├── contracts/             # پنل ترانسفر، امضا یا رد قراردادهای دیجیتالی
        ├── shop/                  # فروشگاه سکه، خرید لایسنس و ارتقای ویژگی‌ها
        └── admin_panel/           # داشبورد ثبت نتایج و مدیریت ادمین‌ها
```

---

## ۳. فرآیند گام‌به‌گام پیاده‌سازی پروژه (Step-by-Step Implementation Guide)

### گام ۱: راه‌اندازی اولیه و پیکربندی پروژه‌ی فلاتر
1.  ایجاد پروژه با فعال‌سازی پشتیبانی از جاوااسکریپت و زبان‌های بومی:
    ```bash
    flutter create --org com.parscoders.fifapro clubs_league_app
    ```
2.  افزودن پکیج‌های پیشرفته به فایل `pubspec.yaml`:
    ```yaml
    dependencies:
      flutter:
        sdk: flutter
      flutter_bloc: ^8.1.3
      dio: ^5.4.0
      hive_flutter: ^1.1.0
      fl_chart: ^0.66.0
      flutter_inappwebview: ^6.0.0
      nativewind: ^2.0.11
      google_fonts: ^6.1.0
      shimmer: ^3.0.0
    ```

### گام ۲: طراحی واسط کاربری (UI) تاریک و لوکس مشابه FotMob
اپلیکیشن فوت‌ماب به دلیل تم تاریک با کنتراست بالا و استفاده از رنگ‌های مشکی اولد (`#0B0F19`) و سبز چمن فوتبالی (`#10B981`) جذابیت فوق‌العاده‌ای دارد. در فلاتر، این کار را با ساخت کلس سفارشی `ThemeData` تنظیم می‌کنیم:
*   طراحی هدر متحرک با ویجت `SliverAppBar` به همراه فیلترهای روز و تاریخ در بالای صفحه.
*   استفاده از افکت بارگذاری درخشان با پکیج `shimmer` هنگام دریافت و بروزرسانی آنلاین مسابقات تا کاربر احساس کند اپلیکیشن بسیار سریع و پویاست.

### گام ۳: همگام‌سازی زنده با EA Sports FC Pro Clubs API در فلاتر
با استفاده از پکیج `Dio`، متدی برای استخراج مستقیم اطلاعات باشگاه‌ها و آمار بازیکنان بدون واسطه پیاده‌سازی می‌کنیم:

```dart
// سرویس اختصاصی فراخوانی اطلاعات از سرورهای الکترونیک آرتز (EA Sports)
class EACubsService {
  final Dio _dio = Dio(BaseOptions(baseUrl: "https://proclubs.ea.com/api/fc/"));

  // دریافت آمار فصلی و برد/باخت‌های کلاب
  async Future<Map<String, dynamic>> fetchClubSeasonalStats(String platform, String clubId) async {
    try {
      final response = await _dio.get(
        'clubs/seasonalStats',
        queryParameters: {
          'platform': platform, // به طور مثال: common-gen5
          'clubIds': clubId
        },
      );
      if (response.statusCode == 200) {
        return response.data;
      }
      throw Exception("خطا در برقراری ارتباط با سرور EA Sports");
    } catch (e) {
      throw Exception("خطای اتصال شبکه: $e");
    }
  }

  // دریافت آمار کامل فردی بازیکنان (گل‌ها، پاس‌گل‌ها و نمرات هر هفته)
  async Future<List<dynamic>> fetchPlayersLeaderboard(String platform, String clubId) async {
    try {
      final response = await _dio.get(
        'members/stats',
        queryParameters: {
          'platform': platform,
          'clubId': clubId
        },
      );
      if (response.statusCode == 200) {
        return response.data['members'] ?? [];
      }
      return [];
    } catch (e) {
      return [];
    }
  }
}
```

### گام ۴: طراحی سیستم درگاه پرداخت درون‌برنامه‌ای زرین‌پال
هنگام خرید اشتراک طلایی (Premium) یا شارژ سکه‌های دیجیتال باشگاه، کلاینت درگاه زرین‌پال را به صورت کاملا امن اجرا می‌کند. از وب‌ویو جهت هندل کردن بازگشت موفق استفاده می‌شود:

```dart
import 'package:flutter/material.dart';
import 'package:flutter_inappwebview/flutter_inappwebview.dart';

class ZarinPalWebViewScreen extends StatelessWidget {
  final String paymentUrl;
  final Function(String authority, String status) onPaymentResult;

  const ZarinPalWebViewScreen({
    super.key,
    required this.paymentUrl,
    required this.onPaymentResult,
  });

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('پرداخت ایمن زرین‌پال'),
        backgroundColor: const Color(0xFF0F172A),
      ),
      body: InAppWebView(
        initialUrlRequest: URLRequest(url: WebUri(paymentUrl)),
        onLoadStart: (controller, url) {
          if (url != null && url.toString().contains('api/payment/verify')) {
            // استخراج پارامترهای تایید پرداخت از آدرس Callback دامین ما
            final String authority = url.queryParameters['Authority'] ?? '';
            final String status = url.queryParameters['Status'] ?? '';
            onPaymentResult(authority, status);
            Navigator.pop(context); // بستن وب‌ویو پس از اتمام پرداخت
          }
        },
      ),
    );
  }
}
```

### گام ۵: پیاده‌سازی ویجت پشتیبانی گفتینو (Goftino Widget inside WebView)
برای داشتن چت گفتینو درون اپلیکیشن فلاتر، یک وب‌ویو سبک و مخفی بدون نمایش آدرس بار طراحی می‌شود تا چت گفتینو به زیبایی باز شود:

```dart
import 'package:flutter/material.dart';
import 'package:flutter_inappwebview/flutter_inappwebview.dart';

class GoftinoChatSupportWidget extends StatelessWidget {
  const GoftinoChatSupportWidget({super.key});

  @override
  Widget build(BuildContext context) {
    const String goftinoKey = "YOUR_GOFTINO_WIDGET_KEY";
    // ساخت لایه HTML جهت بارگذاری و اجرای جاوااسکریپت گفتینو
    const String goftinoHtml = '''
      <!DOCTYPE html>
      <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>body { margin: 0; background: #0B0F19; }</style>
      </head>
      <body>
        <script type="text/javascript">
          window.goftino_id = "$goftinoKey";
          (function(){
            var d=document,g=d.createElement("script"),s=d.getElementsByTagName("script")[0];
            g.type="text/javascript";g.async=true;g.src="https://widget.goftino.com/widget/"+window.goftino_id;
            s.parentNode.insertBefore(g,s);
          })();
        </script>
      </body>
      </html>
    ''';

    return Scaffold(
      appBar: AppBar(
        title: const Text('پشتیبانی آنلاین گفتینو'),
        backgroundColor: const Color(0xFF0B0F19),
      ),
      body: InAppWebView(
        initialData: InAppWebViewInitialData(data: goftinoHtml),
      ),
    );
  }
}
```

### گام ۶: پیاده‌سازی ماژول نقل و انتقالات و امضای قرارداد دیجیتال
*   مربیان لیگ می‌توانند پیشنهادات را روی بستر دیتابیس PostgreSQL ثبت کنند.
*   در اپلیکیشن فلاتر، رویدادهای زنده با استفاده از وب‌سوکت‌ها یا پکیج `supabase_flutter` گوش داده می‌شوند. به محض ارسال قرارداد جدید، اعلان شناور زیبایی در پایین صفحه ظاهر می‌شود و کاربر با تایید آن، مقدار تراکنش سکه را به ولت خود اضافه می‌کند.

---

## ۴. پنل ثبت آمار زنده مسابقات مخصوص مدیران تیم‌ها (Admin Panel)

*   طراحی فرم‌های ورود آمار کاملا واکنش‌گرا و ایمن در بخش `admin_panel` اپلیکیشن فلاتر.
*   تعبیه ویجت آپلود فایل تصویر اسکرین‌شات آمار بازی (FotMob Screenshot) با پکیج `image_picker` و آپلود مستقیم به باکت ذخیره‌سازی ابری سرور (مانند Supabase Storage / S3) به همراه متدهای بهینه‌سازی سایز عکس جهت کاهش مصرف پهنای باند سرور.

---

## ۵. امنیت، بهینه‌سازی عملکرد و بهترین تجارب فلاتر

1.  **برگشت معکوس داده‌ها (Anti-Tampering & Security):** برای جلوگیری از ویرایش مقدار سکه‌ها در حافظه موقت کلاینت، تمامی مقادیر سکه‌های کاربر باید همیشه مستقیماً از سمت بک‌اند استعلام شوند. ذخیره‌سازی محلی تنها به عنوان متد پیش‌نمایش به کار گرفته می‌شود.
2.  **بهینه‌سازی بارگذاری تصاویر (Image Optimization):** استفاده از پکیج `cached_network_image` برای کش هوشمند لوگوهای تیم‌ها و عکس‌های آواتار بازیکنان به منظور لود مجدد فوق‌العاده سریع بدون پهنای باند اضافی.
3.  **مدیریت حافظه (Memory Management):** برای ممانعت از کرش اپلیکیشن در پردازش براکت‌های حذفی بزرگ، از کلاس‌های سازنده اسکرول بهینه فلاتر مانند `ListView.builder` یا `GridView.builder` برای لود فقط لایه‌های مرئی استفاده نمایید.
