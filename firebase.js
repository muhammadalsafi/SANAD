
// ======================================
// SANAD - Firebase Configuration
// ======================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
  getDatabase,
  ref,
  set,
  get,
  push,
  update,
  remove,
  onValue,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";

// إعدادات Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDekRp2jp85vF6znouB9kpb3m03R2Br9xA",
  authDomain: "sanad-85ab6.firebaseapp.com",
  databaseURL: "https://sanad-85ab6-default-rtdb.firebaseio.com",
  projectId: "sanad-85ab6",
  storageBucket: "sanad-85ab6.firebasestorage.app",
  messagingSenderId: "211870371147",
  appId: "1:211870371147:web:06186a1023290d9b626cce",
  measurementId: "G-CKY106FK16"
};

// تشغيل Firebase
const app = initializeApp(firebaseConfig);

// تشغيل قاعدة البيانات
const db = getDatabase(app);

// ======================================
// أدوات التعامل مع قاعدة البيانات
// ======================================

// حفظ بيانات
export async function saveData(path, data) {
  return set(ref(db, path), {
    ...data,
    updatedAt: serverTimestamp()
  });
}

// قراءة بيانات
export async function readData(path) {
  const snapshot = await get(ref(db, path));
  return snapshot.exists() ? snapshot.val() : null;
}

// تحديث بيانات
export async function updateData(path, data) {
  return update(ref(db, path), {
    ...data,
    updatedAt: serverTimestamp()
  });
}

// حذف بيانات
export async function deleteData(path) {
  return remove(ref(db, path));
}

// الاستماع للتحديثات المباشرة
export function listenData(path, callback) {
  return onValue(ref(db, path), (snapshot) => {
    callback(snapshot.val() || {});
  });
}

// إضافة بلاغ جديد بمعرّف تلقائي
export async function addReport(data) {
  const reportRef = push(ref(db, "water_reports"));

  await set(reportRef, {
    ...data,
    createdAt: serverTimestamp()
  });

  return reportRef.key;
}

// تصدير قاعدة البيانات
export { app, db, ref, set, get, push, update, remove, onValue };
