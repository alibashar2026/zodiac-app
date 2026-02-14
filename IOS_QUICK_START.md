# ⚡ دليل النشر السريع - iOS فقط

## 🎯 المعلومات المطلوبة
- **Apple ID**: alicompany3000@gmail.com
- **Bundle ID**: com.zodiacreader.app
- **App Name**: قراءة الأبراج

---

## 🚀 الخطوات السريعة (5 خطوات فقط!)

### 1️⃣ إنشاء حساب Expo (مجاني)
👉 https://expo.dev/signup

### 2️⃣ تثبيت وتسجيل الدخول
```bash
npm install -g eas-cli
cd /app/frontend
eas login
```

### 3️⃣ الحصول على App-Specific Password
1. اذهب إلى: https://appleid.apple.com
2. Sign-In and Security → App-Specific Passwords
3. Generate password وسمّها "EAS Build"
4. احفظ الـ password!

### 4️⃣ بناء ملف IPA (20-30 دقيقة)
```bash
eas build --platform ios --profile production
```

عندما يُطلب منك:
- Apple ID: `alicompany3000@gmail.com`
- Password: [App-specific password من الخطوة 3]
- Bundle ID: اضغط Enter (سيستخدم com.zodiacreader.app)

### 5️⃣ رفع على App Store
```bash
eas submit --platform ios --latest
```

أو استخدم Transporter من Mac App Store.

---

## 📝 معلومات للمراجعين
```
Demo Account:
Email: admin@zodiac.com
Password: admin123
```

---

## 📱 بعد الموافقة
رابط التطبيق سيكون:
```
https://apps.apple.com/app/zodiac-reader/[id]
```

---

**⏱️ وقت المراجعة المتوقع: 1-3 أيام**

للتفاصيل الكاملة، راجع: `/app/IOS_DEPLOYMENT_COMPLETE_GUIDE.md`
