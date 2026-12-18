import {useState} from "react";
import api from "../Service/api";
import {useNavigate} from "react-router-dom";

function Register() {
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const navigate=useNavigate();
    const handleRegister=async(e)=>{
        e.preventDefault();
        try{
            const response=await api.post("/auth/registering",{
                name:name,
                email:email,
                password:password
            })
            alert("registration Successfull");
            navigate("/login");
            console.log(response.data);
        }catch(error){
            console.log(error.response?.data||error.message);
            alert("registration failed");
        }
    };

  return (
    <div>
          <h3>Create Account</h3>
          <form onSubmit={handleRegister}>
            <input
              type="text" placeholder="enter your name"  value={name} onChange={(e)=>setName(e.target.value)}required
            />
           <br></br>
           <input
           type="email" placeholder="enter your email"  value={email} onChange={(e)=>setEmail(e.target.value)} required
           />
           <br></br>
           <input
           type="password" placeholder="enter your password"  value={password} onChange={(e)=>setPassword(e.target.value)} required
           />
           <br></br>
           <button type="submit">Submit</button>
          </form>
    </div>
  )
}

export default Register