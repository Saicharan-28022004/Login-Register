import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from '../components/Home';

import Navbar from '../components/Navbar';
import "./App.css";
import LandingPage from '../components/LandingPage';
import Registration from '../components/Registration';
import Login from '../components/Login';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<LandingPage/>}>
            <Route index element={<Home/>}/>
            <Route path='/login' element={<Login/>} />
            <Route path='/reg' element={<Registration/>}/>

          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App
