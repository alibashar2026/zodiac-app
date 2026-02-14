# تطبيق قراءة الأبراج وتحليل الشخصية 🌟

تطبيق موبايل احترافي لقراءة الأبراج وتحليل الشخصية باستخدام الذكاء الاصطناعي، يعمل على أجهزة iOS وAndroid.

## المميزات الرئيسية ✨

### 1. قراءة الأبراج اليومية
- 12 برج فلكي بألوان جميلة ومتدرجة
- قراءات يومية مولدة بالذكاء الاصطناعي (GPT-5.2)
- أرقام وألوان محظوظة
- معلومات شاملة عن كل برج

### 2. تحليل الشخصية بالذكاء الاصطناعي
- تحليل شامل ومفصل للشخصية
- بناءً على الاسم وتاريخ الميلاد والبرج
- نصائح مهنية وعاطفية
- نقاط القوة والضعف

### 3. نظام المستخدمين
- تسجيل دخول آمن
- حفظ التحليلات السابقة
- ملف شخصي لكل مستخدم

### 4. لوحة تحكم الأدمن
- إدارة المستخدمين
- إحصائيات شاملة
- تحديث محتوى الأبراج
- توزيع المستخدمين حسب الأبراج

### 5. موسيقى هادئة في الخلفية
- موسيقى استرخاء في الخلفية
- إمكانية التشغيل والإيقاف
- تعمل أثناء تصفح التطبيق

## التقنيات المستخدمة 🛠️

### Frontend
- **Expo** - بيئة تطوير React Native
- **React Native** - بناء التطبيق
- **Expo Router** - التنقل في التطبيق
- **TypeScript** - لغة البرمجة
- **Axios** - طلبات HTTP
- **Expo AV** - تشغيل الموسيقى
- **AsyncStorage** - تخزين محلي

### Backend
- **FastAPI** - إطار عمل Python
- **MongoDB** - قاعدة البيانات
- **Motor** - MongoDB async driver
- **JWT** - المصادقة
- **Bcrypt** - تشفير كلمات المرور
- **OpenAI GPT-5.2** - تحليل الشخصية والقراءات

### الذكاء الاصطناعي
- **Emergent LLM Integration** - تكامل OpenAI
- **GPT-5.2** - نموذج اللغة
- **تحليل شخصية متقدم** - باللغة العربية

## معلومات تسجيل الدخول 🔐

### حساب الأدمن الافتراضي
```
البريد الإلكتروني: admin@zodiac.com
كلمة المرور: admin123
```

⚠️ **مهم**: يرجى تغيير كلمة مرور الأدمن بعد أول تسجيل دخول!

## الأبراج المتوفرة 🌙

1. **الحمل** (Aries) - 21 مارس إلى 19 أبريل
2. **الثور** (Taurus) - 20 أبريل إلى 20 مايو
3. **الجوزاء** (Gemini) - 21 مايو إلى 20 يونيو
4. **السرطان** (Cancer) - 21 يونيو إلى 22 يوليو
5. **الأسد** (Leo) - 23 يوليو إلى 22 أغسطس
6. **العذراء** (Virgo) - 23 أغسطس إلى 22 سبتمبر
7. **الميزان** (Libra) - 23 سبتمبر إلى 22 أكتوبر
8. **العقرب** (Scorpio) - 23 أكتوبر إلى 21 نوفمبر
9. **القوس** (Sagittarius) - 22 نوفمبر إلى 21 ديسمبر
10. **الجدي** (Capricorn) - 22 ديسمبر إلى 19 يناير
11. **الدلو** (Aquarius) - 20 يناير إلى 18 فبراير
12. **الحوت** (Pisces) - 19 فبراير إلى 20 مارس

## API Endpoints 🔗

### Authentication
- `POST /api/auth/register` - تسجيل مستخدم جديد
- `POST /api/auth/login` - تسجيل الدخول
- `GET /api/auth/me` - الحصول على معلومات المستخدم الحالي

### Zodiac Signs
- `GET /api/zodiac/signs` - الحصول على جميع الأبراج
- `GET /api/zodiac/sign/{sign}` - معلومات برج محدد
- `GET /api/zodiac/daily/{sign}` - القراءة اليومية لبرج محدد

### AI Analysis
- `POST /api/analysis/personality` - تحليل الشخصية بالذكاء الاصطناعي
- `GET /api/analysis/history` - سجل التحليلات السابقة

### Admin (للأدمن فقط)
- `GET /api/admin/users` - قائمة المستخدمين
- `DELETE /api/admin/users/{user_id}` - حذف مستخدم
- `POST /api/admin/content/daily` - تحديث القراءة اليومية
- `GET /api/admin/stats` - الإحصائيات

## التثبيت والتشغيل 🚀

### المتطلبات
- Node.js 18+
- Python 3.11+
- MongoDB
- Expo CLI

### Backend
```bash
cd backend
pip install -r requirements.txt
python server.py
```

### Frontend
```bash
cd frontend
yarn install
yarn start
```

## Build للنشر على المتاجر 📱

### iOS (App Store)
```bash
cd frontend
eas build --platform ios
eas submit --platform ios
```

### Android (Google Play Store)
```bash
cd frontend
eas build --platform android
eas submit --platform android
```

## البنية المعمارية 🏗️

```
app/
├── backend/
│   ├── server.py           # Backend API
│   ├── .env               # متغيرات البيئة
│   └── requirements.txt   # مكتبات Python
├── frontend/
│   ├── app/               # تطبيق Expo
│   │   ├── (tabs)/       # الصفحات الرئيسية
│   │   ├── auth/         # صفحات المصادقة
│   │   ├── zodiac/       # صفحات تفاصيل الأبراج
│   │   └── _layout.tsx   # التخطيط الرئيسي
│   ├── contexts/         # React Contexts
│   ├── constants/        # الثوابت والبيانات
│   └── components/       # مكونات قابلة لإعادة الاستخدام
└── README.md
```

## المتغيرات البيئية 🔒

### Backend (.env)
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=zodiac_app
EMERGENT_LLM_KEY=your-key-here
JWT_SECRET=your-secret-key-here
```

### Frontend (.env)
```
EXPO_PUBLIC_BACKEND_URL=https://your-api-url.com
```

## الأمان 🔒

- تشفير كلمات المرور باستخدام bcrypt
- JWT للمصادقة
- HTTPS لجميع الطلبات
- التحقق من الصلاحيات للمسارات المحمية

## الدعم والتواصل 📧

للدعم الفني أو الاستفسارات، يرجى التواصل معنا.

## الترخيص 📄

جميع الحقوق محفوظة © 2026

---

**صُنع بـ ❤️ للمهتمين بالأبراج وعلم الفلك**
