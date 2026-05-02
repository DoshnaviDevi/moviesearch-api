import React from 'react';
import './App.css';
import {BrowserRouter as Router ,Routes, Route} from "react-router-dom";
import Home from './components/Home';
import Navbar from './components/Navbar';
import Single from './components/Single';
const App=()=>{
  const url="https://www.omdbapi.com/?&apikey=a7186ed2&";
  return(
    <Router>
   <Navbar  />
   <Routes>
   <Route path="/" element={<Home/>}></Route>
   {/*<Route path="/single/:id" element={<Single/>}></Route>*/}
   </Routes>
    </Router>
   
  )
}
export default App;