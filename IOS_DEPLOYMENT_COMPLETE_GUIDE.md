# 🍎 دليل النشر على App Store - خطوة بخطوة

## معلومات التطبيق
- **Bundle ID**: com.zodiacreader.app
- **Apple ID**: alicompany3000@gmail.com
- **اسم التطبيق**: قراءة الأبراج (Zodiac Reader)

---

## 📋 الخطوات الكاملة

### الخطوة 1️⃣: إنشاء حساب Expo (مجاني)

1. اذهب إلى: https://expo.dev/signup
2. سجل بأي بريد إلكتروني (يمكن استخدام alicompany3000@gmail.com)
3. فعّل الحساب من البريد الإلكتروني

---

### الخطوة 2️⃣: تثبيت EAS CLI على جهازك

افتح Terminal/Command Prompt وشغّل:

```bash
npm install -g eas-cli
```

---

### الخطوة 3️⃣: تسجيل الدخول إلى Expo

```bash
cd /app/frontend
eas login
```

أدخل username و password حساب Expo الذي أنشأته.

---

### الخطوة 4️⃣: ربط المشروع بحساب Expo

```bash
eas init --id
```

هذا سيربط المشروع بحسابك.

---

### الخطوة 5️⃣: إعداد Apple Credentials

عند بناء التطبيق، Expo سيسألك عن:

**Option 1 (الأسهل)**: دع Expo يدير الـ certificates
- اختر: "Yes, let Expo handle it"
- أدخل Apple ID: alicompany3000@gmail.com
- أدخل App-specific password (سأوضح كيف تحصل عليه بعد قليل)

**Option 2**: استخدم certificates موجودة
- اختر: "I will provide my own certificates"

**🔑 كيفية الحصول على App-specific password:**

1. اذهب إلى: https://appleid.apple.com
2. سجل دخول بـ alicompany3000@gmail.com
3. في قسم "Sign-In and Security" → اختر "App-Specific Passwords"
4. اضغط "Generate an app-specific password"
5. سمّها: "EAS Build"
6. انسخ الـ password (ستحتاجه خلال دقائق)

---

### الخطوة 6️⃣: بناء ملف IPA للـ App Store 🚀

```bash
eas build --platform ios --profile production
```

**ماذا سيحدث:**
- ⏱️ سيستغرق 20-30 دقيقة
- 📧 ستصلك إشعارات على بريدك الإلكتروني
- ✅ عند الانتهاء، ستحصل على رابط لتحميل ملف `.ipa`

**خلال عملية البناء، قد يُطلب منك:**
1. ✅ Apple ID: alicompany3000@gmail.com
2. ✅ App-specific password: (الذي حصلت عليه من appleid.apple.com)
3. ✅ Bundle Identifier: com.zodiacreader.app (اضغط Enter للموافقة)
4. ✅ Generate new certificates: نعم (Yes)

---

### الخطوة 7️⃣: تحميل ملف IPA

بعد اكتمال البناء:

```bash
# سيظهر رابط في Terminal مثل:
# https://expo.dev/accounts/[username]/projects/zodiac-reader-app/builds/[build-id]
```

1. افتح الرابط في المتصفح
2. اضغط "Download" لتحميل ملف `.ipa`
3. احفظ الملف على جهازك

---

### الخطوة 8️⃣: إنشاء التطبيق في App Store Connect

1. اذهب إلى: https://appstoreconnect.apple.com
2. سجل دخول بـ alicompany3000@gmail.com
3. اضغط "My Apps" → "➕" (زائد)
4. اختر "New App"

**املأ المعلومات:**
- **Platforms**: iOS
- **Name**: قراءة الأبراج
- **Primary Language**: Arabic
- **Bundle ID**: com.zodiacreader.app (سيظهر تلقائياً)
- **SKU**: zodiac-reader-2026 (أي رقم مميز)
- **User Access**: Full Access

---

### الخطوة 9️⃣: رفع ملف IPA باستخدام EAS Submit

**الطريقة الأسهل (مباشرة من EAS):**

```bash
eas submit --platform ios --latest
```

سيُطلب منك:
1. ✅ Apple ID: alicompany3000@gmail.com
2. ✅ App-specific password: (نفس الـ password السابق)
3. ✅ App Store Connect App ID: (سيظهر تلقائياً أو أدخله يدوياً)

**الطريقة البديلة (باستخدام Transporter):**

1. حمّل تطبيق "Transporter" من Mac App Store
2. افتح Transporter
3. اسحب ملف `.ipa` إلى النافذة
4. اضغط "Deliver"
5. انتظر حتى يكتمل الرفع ✅

---

### الخطوة 🔟: إكمال معلومات التطبيق في App Store Connect

ارجع إلى App Store Connect وأكمل:

#### أ) معلومات التطبيق

**الوصف (العربي):**
```
اكتشف عالم الأبراج وحلل شخصيتك بالذكاء الاصطناعي! 🌟

تطبيق قراءة الأبراج يقدم لك:

✨ قراءات يومية لجميع الأبراج الـ 12
🤖 تحليل شخصية متقدم بالذكاء الاصطناعي
🎨 تصميم جميل بألوان مميزة لكل برج
🎵 موسيقى هادئة للاسترخاء
📊 حظك اليومي وأرقامك المحظوظة

المميزات:
• 12 برج فلكي مع معلومات شاملة
• قراءات يومية محدثة بالذكاء الاصطناعي
• تحليل شخصية مفصل بناءً على اسمك وتاريخ ميلادك
• واجهة عربية جميلة وسهلة الاستخدام
• موسيقى خلفية هادئة
• حفظ تحليلاتك السابقة

سواء كنت من برج الحمل الشجاع، أو الأسد القيادي، أو الحوت الحساس - ستجد كل ما تحتاجه لفهم شخصيتك وحظك اليومي!

ابدأ رحلتك في عالم الأبراج الآن! 🌙⭐
```

**الكلمات المفتاحية:**
```
أبراج، فلك، برجي، حظ، شخصية، تحليل، نجوم، zodiac, horoscope
```

**الفئة:**
- Primary: Lifestyle
- Secondary: Entertainment

**التقييم العمري:** 4+ (Everyone)

#### ب) لقطات الشاشة

**المطلوب:**
- iPhone 6.7": 3-10 صور (1290x2796)
- iPhone 6.5": 3-10 صور (1284x2778)

**نصيحة:** استخدم المحاكي أو جهاز حقيقي لأخذ screenshots.

#### ج) أيقونة التطبيق

- المقاس: 1024x1024 بكسل
- بدون شفافية
- بدون rounded corners

#### د) معلومات إضافية

- **Support URL**: موقعك أو بريدك الإلكتروني
- **Marketing URL**: (اختياري)
- **Privacy Policy**: يجب إنشاء صفحة سياسة خصوصية

---

### الخطوة 1️⃣1️⃣: معلومات المراجعة

**App Review Information:**

**Demo Account (للمراجعين):**
```
Username: admin@zodiac.com
Password: admin123
```

**ملاحظات للمراجع:**
```
تطبيق قراءة الأبراج وتحليل الشخصية بالذكاء الاصطناعي.

للاختبار:
1. سجل دخول بالحساب المقدم أو أنشئ حساب جديد
2. تصفح الأبراج الـ 12 من الشاشة الرئيسية
3. اضغط على أي برج لرؤية القراءة اليومية
4. من الملف الشخصي، يمكن الحصول على تحليل شخصية بالذكاء الاصطناعي

جميع المميزات تعمل باللغة العربية.
```

---

### الخطوة 1️⃣2️⃣: إرسال للمراجعة 🚀

1. تأكد من إكمال جميع الأقسام ✅
2. في صفحة Build، اختر الـ build الذي رفعته
3. اضغط "Add for Review"
4. اختر "Manual Release" أو "Automatic Release"
5. اضغط "Submit for Review"

---

## ⏱️ وقت المراجعة

- **عادةً**: 1-3 أيام عمل
- **أحياناً**: 24 ساعة
- **نادراً**: أسبوع (إذا كان هناك مشاكل)

---

## 📧 الإشعارات

ستصلك إشعارات على alicompany3000@gmail.com:
- ✅ Build completed
- ✅ In Review
- ✅ Ready for Sale
- ❌ Rejected (في حالة الرفض مع الأسباب)

---

## 🎉 بعد الموافقة

سيكون رابط تطبيقك:
```
https://apps.apple.com/app/zodiac-reader/[app-id]
```

يمكن للمستخدمين تحميله مباشرة من App Store! 🎊

---

## ⚠️ مشاكل شائعة وحلولها

### Build Failed
- تأكد من اتصال الإنترنت
- تأكد من Apple ID صحيح
- جرب مرة أخرى: `eas build --platform ios --profile production`

### Certificate Error
- اختر "Generate new certificates"
- تأكد من App-specific password صحيح

### Upload Failed
- تأكد من Bundle ID مطابق لما في App Store Connect
- تأكد من Version Number مناسب (1.0.0)

---

## 📞 الدعم

إذا واجهت أي مشكلة:
1. راجع logs: `eas build:list`
2. راجع Expo Dashboard: https://expo.dev
3. تواصل معي للمساعدة

---

**🚀 ابدأ الآن من الخطوة 1! حظاً موفقاً!**
