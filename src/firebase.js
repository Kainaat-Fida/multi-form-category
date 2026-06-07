import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDK7cByl7EgTxr1JPnppX-Vp3XyfAbDBP8",
  authDomain: "multi-steps-form-product.firebaseapp.com",
  projectId: "multi-steps-form-product",
  storageBucket: "multi-steps-form-product.firebasestorage.app",
  messagingSenderId: "658820095306",
  appId: "1:658820095306:web:eee768d3f6a0678001f5b3"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
