import { createContext, useContext } from "react";
import { useState } from "react";
import axios from "axios"
import {toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AuthContext=createContext()
const backendURL="http://localhost:3000"

export const AuthProvider=({children})=>{
    const [user, setUser] = useState(() => {
        // LOAD USER FROM LOCAL STORAGE ON FIRST RENDER
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });


    //login user
    const login=async (email,password)=>{
        try{
            const response=await axios.post(backendURL+"/api/auth/login",{email,password})
            console.log(response.data)
            
            const userData = {token:response.data.token,userInfo:response.data.user}

            localStorage.setItem('user',JSON.stringify(userData));  //storing user info in local storage
            setUser(userData)
            toast.success("LoggedIn successfully...")
            return true;
        }catch(err){
            console.log(`login failed: ${err}`)
            toast.error("Failed to login")
            return false
        }
    }

    //logout user
    const logout=()=>{
        localStorage.removeItem('user') //removing the data from local storage
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{user,setUser,login,logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuthContext=()=>useContext(AuthContext)