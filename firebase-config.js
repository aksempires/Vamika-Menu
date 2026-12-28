// ============================================================================
// VAMIKA ORDER DESK — SHARED FIREBASE CONFIG & HELPERS
// Crafted by Kreon · AKS TECHNOLOGY | An AKS EMPIRE Venture
// ============================================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

export const firebaseConfig = {
  apiKey: "AIzaSyDQmJXISuFAegksfVs75UH5jsITrz0XHck",
  authDomain: "vamika-order-desk.firebaseapp.com",
  projectId: "vamika-order-desk",
  storageBucket: "vamika-order-desk.firebasestorage.app",
  messagingSenderId: "863011817611",
  appId: "1:863011817611:web:ec68ab35ee666bf942ac8e"
};

// Store ID (Multi-tenant ready: change this when deploying for another cafe)
export const STORE_ID = "vamika";

// First-time Owner Email (Create this account in Firebase Auth -> Users)
export const BOOTSTRAP_OWNER_EMAIL = "owner@vamika.in";

export const isConfigPlaceholder = () =>
  !firebaseConfig.apiKey || firebaseConfig.apiKey.startsWith("PASTE_YOUR");

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Default Store Settings (used for initial seeding in Admin Panel)
export const DEFAULT_SETTINGS = {
  storeName: "Vamika Cake & Fast Food",
  tagline: "Fresh Cakes, Pizzas, Burgers & Shakes",
  address: "Main Market, Govindgarh, Dist. Rewa, MP 486550",
  phone: "919999999999",
  upiId: "vamika@upi",
  isOpen: true,
  deliveryFee: 20,
  freeDeliveryAbove: 299,
  riderLockMinutes: 3,
  requireDeliveryPin: true
};

// Default 20 Vamika Menu Items (1-click seed from Admin Panel)
export const DEFAULT_MENU = [
  { name: "Black Forest Cake (500g)", category: "Cakes", price: 349, veg: true, inStock: true, popular: true },
  { name: "Chocolate Truffle Cake (500g)", category: "Cakes", price: 399, veg: true, inStock: true, popular: true },
  { name: "Butterscotch Cake (500g)", category: "Cakes", price: 349, veg: true, inStock: true, popular: false },
  { name: "Pineapple Pastry (1 Pc)", category: "Cakes", price: 49, veg: true, inStock: true, popular: false },
  { name: "Choco Lava Cup", category: "Cakes", price: 79, veg: true, inStock: true, popular: true },
  { name: "Margherita Cheese Pizza (Medium)", category: "Pizza", price: 169, veg: true, inStock: true, popular: false },
  { name: "Paneer Tikka Pizza (Medium)", category: "Pizza", price: 249, veg: true, inStock: true, popular: true },
  { name: "Farmhouse Veggie Pizza (Medium)", category: "Pizza", price: 219, veg: true, inStock: true, popular: false },
  { name: "Cheese Corn Pizza (Medium)", category: "Pizza", price: 189, veg: true, inStock: true, popular: true },
  { name: "Crispy Aloo Tikki Burger", category: "Burgers & Sandwich", price: 59, veg: true, inStock: true, popular: true },
  { name: "Double Cheese Veg Burger", category: "Burgers & Sandwich", price: 99, veg: true, inStock: true, popular: false },
  { name: "Paneer Makhani Burger", category: "Burgers & Sandwich", price: 119, veg: true, inStock: true, popular: true },
  { name: "Veg Cheese Grilled Sandwich", category: "Burgers & Sandwich", price: 89, veg: true, inStock: true, popular: false },
  { name: "Veg Chowmein (Full)", category: "Fast Food", price: 99, veg: true, inStock: true, popular: true },
  { name: "Paneer Chilli Dry", category: "Fast Food", price: 169, veg: true, inStock: true, popular: false },
  { name: "Veg Manchurian (Gravy/Dry)", category: "Fast Food", price: 129, veg: true, inStock: true, popular: true },
  { name: "Peri-Peri French Fries", category: "Fast Food", price: 89, veg: true, inStock: true, popular: false },
  { name: "Classic Cold Coffee", category: "Shakes & Drinks", price: 89, veg: true, inStock: true, popular: true },
  { name: "Oreo Thick Shake", category: "Shakes & Drinks", price: 119, veg: true, inStock: true, popular: true },
  { name: "KitKat Chocolate Shake", category: "Shakes & Drinks", price: 129, veg: true, inStock: true, popular: false }
];

// Pure-JS SHA-256 (works on both HTTPS and local HTTP without crypto.subtle issues)
export function sha256Hex(ascii) {
  function rightRotate(value, amount) {
    return (value >>> amount) | (value << (32 - amount));
  }
  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let result = "";
  const words = [];
  const asciiBitLength = ascii.length * 8;
  let hash = sha256Hex.h || [];
  let k = sha256Hex.k || [];
  let primeCounter = k.length;
  const isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  sha256Hex.h = hash.slice(0, 8);
  sha256Hex.k = k;
  hash = hash.slice(0, 8);
  ascii += "\x80";
  while ((ascii.length % 64) - 56) ascii += "\x00";
  for (let i = 0; i < ascii.length; i++) {
    const j = ascii.charCodeAt(i);
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;
  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2];
      const a = hash[0], e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
      hash.pop();
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? "0" : "") + b.toString(16);
    }
  }
  return result;
}

export function hashDeliveryPin(orderId, pin, salt) {
  return sha256Hex(`${orderId}:${String(pin).trim()}:${salt}`);
}

export function generatePinAndSalt() {
  const pin = String(Math.floor(1000 + Math.random() * 9000));
  const chars = "abcdef0123456789";
  let salt = "";
  for (let i = 0; i < 16; i++) salt += chars[Math.floor(Math.random() * chars.length)];
  return { pin, salt };
}

export function formatINR(num) {
  return "₹" + Number(num || 0).toLocaleString("en-IN");
}

export function formatTime(ts) {
  if (!ts) return "--:--";
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
}

export function formatDateShort(ts) {
  if (!ts) return "";
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
}

export function formatCountdown(msRemaining) {
  const sec = Math.max(0, Math.ceil(msRemaining / 1000));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function cleanPhone(p) {
  const digits = String(p || "").replace(/\D/g, "");
  if (digits.length === 10) return "91" + digits;
  return digits;
}

export function buildWaLink(phone, text) {
  const p = cleanPhone(phone);
  return `https://wa.me/${p}?text=${encodeURIComponent(text)}`;
}

// Web Audio Notification Chime (no external MP3 needed)
let audioCtx = null;
export function unlockAudio() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return true;
  } catch (e) {
    return false;
  }
}

export function playAlertChime(type = "new") {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const notes = type === "rider" ? [660, 880, 1046] : type === "success" ? [523, 784] : [880, 1175, 880];
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.14);
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.22, audioCtx.currentTime + idx * 0.14 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + idx * 0.14 + 0.25);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(audioCtx.currentTime + idx * 0.14);
      osc.stop(audioCtx.currentTime + idx * 0.14 + 0.28);
    });
  } catch (e) {
    // Browser blocked autoplay until user clicks once
  }
}

export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function showToast(msg, type = "info") {
  let box = document.getElementById("vmk-toast-box");
  if (!box) {
    box = document.createElement("div");
    box.id = "vmk-toast-box";
    box.style.cssText =
      "position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;flex-direction:column;gap:8px;max-width:92vw;pointer-events:none;";
    document.body.appendChild(box);
  }
  const el = document.createElement("div");
  const bg = type === "error" ? "#b91c1c" : type === "success" ? "#15803d" : "#1e1b18";
  el.style.cssText = `background:${bg};color:#fff;padding:11px 18px;border-radius:12px;font-size:13.5px;font-weight:600;box-shadow:0 10px 25px rgba(0,0,0,.25);text-align:center;animation:vmkFade .2s ease;`;
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity .3s";
    setTimeout(() => el.remove(), 300);
  }, 3200);
}

export function showConfigWarningIfNeeded() {
  if (!isConfigPlaceholder()) return;
  const bar = document.createElement("div");
  bar.style.cssText =
    "background:#fef3c7;color:#92400e;border-bottom:2px solid #f59e0b;padding:12px 16px;font-size:13px;font-weight:600;text-align:center;";
  bar.innerHTML =
    "⚠️ Firebase Config abhi set nahi hai! <code>firebase-config.js</code> khol kar apna <code>firebaseConfig</code> paste karein.";
  document.body.prepend(bar);
}
