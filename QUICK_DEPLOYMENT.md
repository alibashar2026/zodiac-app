# دليل النشر السريع ⚡

## خطوات سريعة للنشر

### 1️⃣ تثبيت الأدوات
```bash
npm install -g eas-cli
cd /app/frontend
eas login
```

### 2️⃣ بناء للإنتاج

#### iOS (App Store)
```bash
eas build --platform ios --profile production
```

#### Android (Google Play)
```bash
eas build --platform android --profile production
```

### 3️⃣ رفع إلى المتاجر

#### iOS
```bash
eas submit --platform ios --latest
```

#### Android
```bash
eas submit --platform android --latest
```

---

## معلومات التطبيق

**اسم التطبيق**: قراءة الأبراج
**Bundle ID**: com.zodiacreader.app
**Package Name**: com.zodiacreader.app

---

## حساب التجربة للمراجعين

```
Email: admin@zodiac.com
Password: admin123
```

---

## روابط مهمة

- App Store Connect: https://appstoreconnect.apple.com
- Google Play Console: https://play.google.com/console
- Expo Dashboard: https://expo.dev

---

## المتطلبات

### iOS
- ✅ حساب Apple Developer ($99/سنة)
- ✅ Mac مع Xcode (للتحضير)

### Android
- ✅ حساب Google Play Developer ($25 مرة واحدة)

---

## وقت النشر المتوقع

- **البناء**: 15-30 دقيقة
- **المراجعة iOS**: 1-3 أيام
- **المراجعة Android**: 1-7 أيام

---

**ملاحظة**: يجب إكمال معلومات التطبيق في App Store Connect و Google Play Console قبل الإرسال للمراجعة.
