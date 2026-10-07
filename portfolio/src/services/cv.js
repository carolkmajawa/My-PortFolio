// src/services/cv.js
import { api, isRemote } from "./api";

const API_URL = process.env.VUE_APP_API_URL || "";
const LOCAL_KEY = "carol-cv-meta";

// ---------- remote ----------
async function remoteGetMeta() {
  return api.get("/cv");
}

async function remoteVerifyPin(pin) {
  // Ask the server to check the PIN. No secret reaches the browser.
  const res = await fetch(`${API_URL}/cv`, {
    method: "PUT",
    // We don't send a file here — just probe the PIN.
    // The server returns 403 if wrong, and we treat that as "rejected".
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pin, probe: true }),
  });

  if (res.status === 403) return false;
  if (!res.ok && res.status !== 400) {
    // 400 = "no file", which still means the PIN was accepted
    return false;
  }
  return true;
}

async function remoteUpdate(file, pin) {
  const form = new FormData();
  form.append("file", file);
  form.append("pin", pin);

  const res = await fetch(`${API_URL}/cv`, {
    method: "PUT",
    body: form,
  });

  if (res.status === 403) throw new Error("Invalid PIN");
  if (!res.ok) throw new Error(`CV update failed: ${res.status}`);
  return res.json();
}

// ---------- local fallback (dev only) ----------
function localGetMeta() {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    return raw ? JSON.parse(raw) : { url: "/cv.pdf", updatedAt: "January 2026" };
  } catch {
    return { url: "/cv.pdf", updatedAt: "January 2026" };
  }
}

// NOTE: this dev-only PIN is intentionally *not* the real one.
// The real one lives in the server env as a bcrypt hash.
function localCheckPin(pin) {
  return pin === "0000"; // placeholder for local dev
}

// ---------- public API ----------
export const cvService = {
  async getMeta() {
    if (isRemote()) return remoteGetMeta();
    return localGetMeta();
  },

  async verifyPin(pin) {
    if (isRemote()) return remoteVerifyPin(pin);
    return localCheckPin(pin);
  },

  async update(file, pin) {
    if (isRemote()) return remoteUpdate(file, pin);

    // Local fallback: just swap the download link for this session.
    if (!localCheckPin(pin)) throw new Error("Invalid PIN");
    const url = URL.createObjectURL(file);
    const meta = { url, updatedAt: new Date().toISOString().slice(0, 10) };
    localStorage.setItem(LOCAL_KEY, JSON.stringify(meta));
    return meta;
  },

  defaultUrl: "/cv.pdf",
};