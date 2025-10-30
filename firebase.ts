import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getAuth } from 'firebase/auth';

// Your app's Firebase project configuration.
const firebaseConfig = {
  apiKey: "AIzaSyB0j4zHyQCosimZxG83wibOSuGoGiHml7U",
  authDomain: "vicas-36b68.firebaseapp.com",
  databaseURL: "https://vicas-36b68-default-rtdb.firebaseio.com",
  projectId: "vicas-36b68",
  storageBucket: "vicas-36b68.firebasestorage.app",
  messagingSenderId: "405276000741",
  appId: "1:405276000741:web:0454779d107f758622ef0c",
  measurementId: "G-V8VMPQQHLT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get a reference to the database service
export const database = getDatabase(app);

// Get a reference to the auth service
export const auth = getAuth(app);
