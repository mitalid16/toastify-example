import React, { useState } from "react";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
const Form = () => {
    const [name,setName]=useState();
    const [email,setEmail]=useState();
    const [password,setPassword]=useState();
    const [confirmPass,setConfirmPass]=useState();
    const handleSubmit = (event) =>{
        event.preventDefault();
        if(name &&  email && password && confirmPass ){
           
            if(password === confirmPass){
                toast.success("sign Up successfully")
            }else{
                toast.error("Error : Password and Confirm Pass word must be Same")
            }
        }else{
            toast.error("All fields are mandatory")
        }
    }

return(
    <div>
        <form onSubmit={handleSubmit}>
            <p className="heading">Sign Up</p>
            <div>
                <p className="fieldName">Name</p>
                <input type="text" onChange={(event)=>setName(event.target.value)}></input>
                <p className={name?"data":"noData"}>{name? "" : "Name is required"}</p>
             </div>
             <div>
                <p className="fieldName">Email</p>
                <input type="email" onChange={(event)=>setEmail(event.target.value)}></input>
                <p className={email?"data":"noData"}>{email? "" : "Email is required"}</p>
             </div>
             <div>
                <p className="fieldName">Password</p>
                <input type="Password" onChange={(event)=>setPassword(event.target.value)}></input>
                <p className={password?"data":"noData"}>{password? "" : "Password is required"}</p>
             </div>
             <div>
                <p className="fieldName">Confirm Password</p>
                <input type="Password" onChange={(event)=>setConfirmPass(event.target.value)}></input>
                <p className={confirmPass?"data":"noData"}>{confirmPass? "" : "Confirm Password is required"}</p>
             </div>
              <div>
                <button>Sign Up</button>
              </div>
        </form>
    </div>
)
}
export default Form;