let loadedConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
  appId: "YOUR_APP_ID"
};

try {
  const res = await fetch("/firebase-applet-config.json", { cache: "no-store" });
  if (res.ok) {
    loadedConfig = await res.json();
  }
} catch (_err) {
  // Falls back to placeholder config if firebase-applet-config.json is unavailable
}

export const firebaseConfig = loadedConfig;

// Business details and social links
export const brand = { name: "7GATES", phone: "+254 758 303629", email: "" };
export const social = {
  Facebook: "", Instagram: "", X: "", WhatsApp: "https://wa.me/254758303629", LinkedIn: "", YouTube: "", TikTok: ""
};
