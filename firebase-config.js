// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBljQfcvur74yzuw0R1wRDsDEFwdQV54Kc",
  authDomain: "mi-web-iptv.firebaseapp.com",
  projectId: "mi-web-iptv",
  storageBucket: "mi-web-iptv.firebasestorage.app",
  messagingSenderId: "327895836133",
  appId: "1:327895836133:web:229c4128118f123d817b0c",
  measurementId: "G-878G5SRDR2"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
