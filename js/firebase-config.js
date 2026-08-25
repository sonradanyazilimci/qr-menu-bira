// Firebase Console > Project settings > General > "Your apps" > Web app
// bölümünden aldığınız yapılandırma bilgilerini aşağıya yapıştırın.
//
// Bu değerler "gizli" değildir — Firebase web uygulamalarında herkese açık
// olarak yayınlanır. Güvenlik, Firestore ve Storage "Rules" dosyalarıyla
// sağlanır (bkz. README.md), API anahtarıyla değil.

export const firebaseConfig = {
  apiKey: "AIzaSyBzgQTNm-8yHcBOxbqiFqI6-MfOb4liCZk",
  authDomain: "qr-menu-bira-app.firebaseapp.com",
  projectId: "qr-menu-bira-app",
  storageBucket: "qr-menu-bira-app.firebasestorage.app",
  messagingSenderId: "710772645055",
  appId: "1:710772645055:web:54e5fd30d49862a7c23a0a",
};

export const FIREBASE_CONFIGURED = firebaseConfig.apiKey !== "BURAYA_API_KEY";
