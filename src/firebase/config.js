import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
import 'firebase/compat/storage';
const firebaseConfig = {
    apiKey: "AIzaSyC_Nhjtki_OgP90zG10yov6jpn4AWZEo9I",
    authDomain: "olx-clone-bc880.firebaseapp.com",
    projectId: "olx-clone-bc880",
  storageBucket: "olx-clone-bc880.appspot.com",
  messagingSenderId: "427735690969",
  appId: "1:427735690969:web:c259de430a75c40b9958c8",
  measurementId: "G-44CPF5XC0J"
  };

 export default firebase.initializeApp(firebaseConfig)