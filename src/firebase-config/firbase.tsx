
import { initializeApp } from "firebase/app";
import {getAuth,GoogleAuthProvider} from"firebase/auth"


const firebaseConfig = {
  apiKey: "AIzaSyDO5bQbMt_CaKOZZyqmACGiadI1ESee6fk",
  authDomain: "fir-course-4f7d9.firebaseapp.com",
  projectId: "fir-course-4f7d9",
  storageBucket: "fir-course-4f7d9.firebasestorage.app",
  messagingSenderId: "381751201604",
  appId: "1:381751201604:web:1f7e6eef192f6454f15111",
  measurementId: "G-P78F51WWS9"
};

const app = initializeApp(firebaseConfig);
export const auth=getAuth(app)
export const GoogleProvider=new GoogleAuthProvider()
