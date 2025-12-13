import React,{useState} from "react";
import {auth} from "./firebase.js";
import {signInWithEmailAndPassword,createUserWithEmailAndPassword,signOut} from "firebase/auth";


export default function Auth({user}){
    const[email,setEmail]=useState("");
    const [pass,setPass]=useState("");
    const [mode,setMode]=useState("login");
    function submit(e){
        e.preventDefault();
        if(mode==="signup"){
            createUserWithEmailAndPassword(auth,email,pass)
            .catch(err=>alert(err.message));
        }
        else{
            signInWithEmailAndPassword(auth,email,pass)
            .catch(err=>alert(err.message));
        }
    }
    return(
        <>
        <h2>{mode==="signup"?"Create Account":"login"}</h2>
        {!user?(
            <form onSubmit={submit}>
                <input 
                placeholder="email"
                className="input"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
           />
            <input 
                placeholder="password"
                type="password"
                className="input"
                value={pass}
                onChange={(e)=>setPass(e.target.value)}
           />
           <button 
           className="add"
           type="submit">{mode==="signup"?"sign up":"login"}</button>
           <p onClick ={()=>setMode(mode==="signup"?"login":"signup")}>
            {mode==="signup"?"already have an account? login":"don't have an account? sign up"}
           </p> 
            </form>
        ):(
            <>
            <p>logged in as :{user.email}</p>
            <button 
            className="delete" 
            onClick={()=>signOut(auth)}>Logout</button>
            </>
        )}
            
        
        </>
    );
    
}