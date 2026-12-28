/* =====================================================================
   إعدادات العميل — الملف الوحيد اللي بيتغير من عميل لعميل
   Customer settings — the only file that changes per customer
   ===================================================================== */
export default {
  // اسم البرنامج اللي يظهر للعميل (فوق شاشة الدخول وعلى أمر الشراء)
  appName: "ميدان",

  // من Firebase: Project settings > General > Your apps > Web app > SDK setup and configuration > Config
  firebase: {
    apiKey: "PASTE_API_KEY",
    authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
    projectId: "PASTE_PROJECT_ID",
    storageBucket: "PASTE_PROJECT_ID.firebasestorage.app",
    messagingSenderId: "PASTE_SENDER_ID",
    appId: "PASTE_APP_ID"
  },

  // UID حساب الأدمن من Firebase: Authentication > Users (نفس الرقم لازم يتحط في firestore.rules)
  adminUid: "PASTE_ADMIN_UID",

  // موقع الشغل الافتراضي: الحضور مسموح جوه دائرة نصف قطرها radius متر
  site: { lat: 0, lng: 0, radius: 2000 },

  shiftHours: 12,        // ساعات الوردية
  earlyToleranceMin: 10, // دقايق السماح قبل الموعد
  offlineMinutes: 30,    // أقصى مدة لتسجيل بصمة بدون إنترنت

  // رقم واتساب الدعم بصيغة دولية بدون + (مثال 9665xxxxxxxx). فاضي = يخفي الزر
  supportWhatsApp: "",

  // الشركات/المواقع اللي تتعمل أول مرة يدخل الأدمن (الأولى هي الافتراضية للعمال)
  companies: [
    { id: "main", name: "الشركة الرئيسية", sheet: "Main" }
  ],

  // إشعارات الأجهزة (اختياري). فاضي = الإشعارات مقفولة
  push: { url: "", vapidPublicKey: "" }
};
