FIZIKA 9 — OFLAYN (PWA) PAKET
==============================
Bu papkadagi hamma fayllarni bitta joyga (bitta manzilga) joylang. Muhim: manzil https:// bilan boshlanishi kerak
(fayl sifatida «file://» ochilsa, oflayn ilova ishlamaydi — darslikning o'zi esa baribir ishlaydi).

BEPUL JOYLASHTIRISH USULLARI
1) GitHub Pages: yangi repozitoriy oching → hamma fayllarni yuklang → Settings → Pages → Branch: main → Save.
   Manzil: https://FOYDALANUVCHI.github.io/REPO/
2) Netlify Drop (netlify.com/drop): papkani brauzerga tashlang — manzil darhol beriladi.
3) Firebase Hosting (siz allaqachon Firebase ishlatyapsiz): firebase init hosting → public papka = shu papka → firebase deploy.

QANDAY ISHLAYDI
• O'quvchi manzilni bir marta ochadi (internet bilan) — darslik qurilmaga saqlanadi.
• Pastdagi 📲 tugmasi yoki brauzer menyusi orqali «Ilovani o'rnatish» — bosh ekranda belgi paydo bo'ladi.
• Keyin internetsiz ham ochiladi: ma'ruza, laboratoriya, testlar, adaptiv tizim, ovozli o'qish ishlaydi.
• Internet kerak bo'ladigan qismlar: sinf chati, vazifalar almashinuvi (Firebase), tashqi video va SI havolalari.
  Oflayn paytda tepada «Oflayn rejim» yozuvi chiqadi; internet qaytganda hammasi davom etadi.

YANGILASH
Yangi index.html ni joylasangiz, sw.js dagi versiya raqamini ham o'zgartiring (yoki make_pwa.py ni qayta ishga tushiring) —
o'quvchilarga yangi versiya keyingi ochilishda avtomatik tushadi.
