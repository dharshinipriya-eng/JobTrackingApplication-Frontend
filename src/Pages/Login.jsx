
import React from 'react'
import {useState} from "react";
import api from "../Service/api";
import {useNavigate,Link} from "react-router-dom";

function Login() {
    const[email,setEmail]=useState("");
    const[password,setPassWord]=useState("");
    const navigate=useNavigate();
    const handleLogin=async (e)=>{
        e.preventDefault();
        try{
        const response=await api.post("/auth/loginn",{
             email:email,
             password:password

        });
        console.log("Full response:", response.data);
            console.log("Token:", response.data.token);

           localStorage.setItem("token",response.data.token);
             alert("login Successfull");
             navigate("/dashboard");
           
    }
    catch(error){
        console.log(error.response?.data||error.message);
        alert("login is failed");
    }         
    }
  return (
    <div>
        <h3>Login</h3>
        <form onSubmit={handleLogin}>
        <input type="email" placeholder='enter your email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <br>
        </br>
         <input type="password" placeholder='enter your password' value={password} onChange={(e)=>setPassWord(e.target.value)}required/>
         <br></br>
         <button type="submit">Login</button>
        </form>
        <p>
            Don't have an Account
           <Link to="/register">Register</Link>
        </p>
    </div>
  )
}

export default Login