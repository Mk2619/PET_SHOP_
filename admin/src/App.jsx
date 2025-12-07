import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import { Route, Routes } from 'react-router-dom'
import Add from './pages/Add/Add'
import List from './pages/List/List'
import Orders from './pages/Orders/Orders'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ConsultData from './pages/ConsultData/ConsultData';
import PetGrooming from './pages/PetGrooming/PetGrooming';
import AdminDogBoarding from './pages/DogBoarding/AdminDogBoarding';



const App = () => {
  return (
    <div className='app'>
      <ToastContainer />
      <Navbar />
      <hr />
      <div className="app-content">
        <Sidebar />
        <Routes>
         
          <Route path="/add" element={<Add />} />
          <Route path="/list" element={<List />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/consultdata" element={< ConsultData/>} />
           <Route path="/petgrooming" element={< PetGrooming/>} />
           <Route path="/dogboarding" element={<AdminDogBoarding/>} />
        </Routes>
      </div>
    </div>
  )
}

export default App