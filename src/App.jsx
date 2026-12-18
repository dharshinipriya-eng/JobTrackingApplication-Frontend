import { useState } from 'react'
import  {Routes,Route} from "react-router-dom";
import TestConnection from "./TestConnection.jsx";
import Register from "./Pages/Register";
import Login from "./Pages/Login";
import DashBoard from "./Pages/Dashboard";

function App() {
  return (
    <div>

     <Register/>
     <Routes>
      <Route path="/register" element={<Register/>}></Route>
      <Route path="/login" element={<Login/>}></Route>
      <Route path="/dashboard" element={<DashBoard/>}></Route>
     </Routes>
     </div>
  )
}

    
export default App
