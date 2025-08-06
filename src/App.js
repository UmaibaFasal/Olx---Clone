import React,{useContext,useEffect} from 'react';
import {BrowserRouter,Routes, Route} from "react-router-dom";
import Signup from './pages/Signup';
import Login from './pages/Login';
import { AuthContext, FirebaseContext } from './store/firebaseContext';
import './App.css';
import Home from './pages/Home';
import Create from './pages/Create'
import Viewpost from './pages/ViewPost'
import Post from './store/PostContext';

function App(){
  const {setUser}=useContext(AuthContext)
  const {firebase} = useContext(FirebaseContext)

  useEffect(()=>{
    firebase.auth().onAuthStateChanged((user)=>{
      setUser(user)
    })
  })
  return (
    <div>
    <Post> 
      <BrowserRouter>
      <Routes>
        <Route exact path='/' element={<Home/>} />
        <Route path='/signup' element={<Signup/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/create' element={<Create/>} />
        <Route path='/view' element={<Viewpost/>}/>
        </Routes>
      </BrowserRouter>
    </Post>
    </div>
  );
}

export default App;

