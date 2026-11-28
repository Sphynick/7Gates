import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, getDocFromServer } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

export const OperationType = Object.freeze({
  CREATE: "create",
  UPDATE: "update",
  DELETE: "delete",
  LIST: "list",
  GET: "get",
  WRITE: "write"
});

export const isConfigured = Boolean(
  firebaseConfig?.apiKey &&
  !String(firebaseConfig.apiKey).startsWith("YOUR")
);

export const app = isConfigured ? initializeApp(firebaseConfig) : null;
export const auth = app ? getAuth(app) : null;
export const db = app
  ? (firebaseConfig.firestoreDatabaseId
      ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
      : getFirestore(app))
  : null;

export const attachedImages = [
  "/assets/aistudio/Modern_Luxury_Home_at_Twilight__1__5c11c636.png",
  "/assets/aistudio/Modern_Luxury_Villa_with_Landscaped_Driveway_c442924f.png",
  "/assets/aistudio/Modern_Luxury_Villa_at_Dusk_f13d6814.png",
  "/assets/aistudio/Modern_Luxury_Villa_with_Landscaped_Gardens_06dec058.png",
  "/assets/aistudio/Modern_Luxury_Home_at_Twilight_f8c66b51.png",
  "/assets/aistudio/Modern_Luxury_Villa_with_Tropical_Landscaping_ee7846fb.png"
];

export function handleFirestoreError(error, operationType, path) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid ?? null,
      email: auth?.currentUser?.email ?? null,
      emailVerified: auth?.currentUser?.emailVerified ?? null,
      isAnonymous: auth?.currentUser?.isAnonymous ?? null,
      tenantId: auth?.currentUser?.tenantId ?? null,
      providerInfo: auth?.currentUser?.providerData?.map((provider) => ({
        providerId: provider.providerId,
        email: provider.email
      })) || []
    },
    operationType,
    path
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection() {
  if (!db) return;
  try {
    await getDocFromServer(doc(db, "test", "connection"));
  } catch (error) {
    if (error instanceof Error && error.message.includes("the client is offline")) {
      console.error("Please check your Firebase configuration.");
    }
  }
}

export function formatAuthError(err) {
  const code = err?.code || "";
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Wrong email or password.";
    case "auth/email-already-in-use":
      return "That email already has an account. Sign in instead.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/operation-not-allowed":
      return "Email/password sign-in isn’t enabled in Firebase Authentication yet. Continue with Google or enable Email/Password in Firebase Console.";
    case "auth/popup-blocked":
      return "Sign-in pop-up was blocked by your browser. Please allow pop-ups and try again.";
    case "auth/popup-closed-by-user":
      return "Sign-in pop-up was closed before finishing.";
    case "auth/unauthorized-domain":
      return "This domain isn’t authorized in Firebase Authentication settings.";
    default:
      return err?.message ? `Sign-in failed (${code || "error"}).` : "Couldn’t sign in. Check your details and try again.";
  }
}

testConnection();
