// src/firebase.jsx
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

// Your Firebase configuration object
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCz-Bzn-Cb6iI7aqVs0wg_1qVxPiZmxtMk",
  authDomain: "timelinex1-15907.firebaseapp.com",
  projectId: "timelinex1-15907",
  storageBucket: "timelinex1-15907.firebasestorage.app",
  messagingSenderId: "282410845236",
  appId: "1:282410845236:web:13822b805b374dd7043661"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Set up authentication
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    // Extract name properly
    const fullName = user.displayName || "";
    const [firstName = "", lastName = ""] = fullName.split(" ");

    // Google doesn’t give password → generate one
    const generatedPassword = Math.random().toString(36).slice(-10) + "A@1";

    return {
      firstName,
      lastName,
      email: user.email,
      photoURL: user.photoURL,
      password: generatedPassword,   // send this to backend
    };
  } catch (error) {
    console.error("Google Sign-In Error:", error);
    throw error;
  }
};
