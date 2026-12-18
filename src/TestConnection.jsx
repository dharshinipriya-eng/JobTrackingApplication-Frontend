import { useEffect } from "react";
import api from "./Service/api.js";

function TestConnection() {
    useEffect(()=>{
        api.get("/jobDetail/getUser/")
        .then((response)=>{
            console.log("backend connected");
            console.log(response.data);
                })
        .then((error)=>{
            console.log("Error:",error.response?.status);
            console.log("error occured:",error.message);
        }
        )
    },[])
  return (
    <div>
       <h3>TestConnection</h3> 
        </div>
  )
}

export default TestConnection