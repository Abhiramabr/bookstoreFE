import React, { useContext } from 'react'
import './Auth.css'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link, useNavigate } from "react-router-dom";
import { useState } from 'react';
import { googleLogin, loginUser, registerUser } from '../Services/AllApi';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import { toast } from 'react-toastify';
import { AuthContext } from '../context/AuthContext';


const Auth = ({isFromRegister}) => {

  const{token, saveToken}= useContext(AuthContext)

//Returns a function that lets you navigate programmatically in the browser in response to user interactions or effects.
  const navigate = useNavigate()

  const [userData, setUserData]= useState({
    userName:'',
    email:'',
    password:''
  })

  const onRegisterClick = async()=>{
    try {
      if(userData.userName=='' || userData.password=='' || userData.email==''){
        alert('Please Fill the Form')

      }else{
        let apiResponse = await registerUser(userData)
        console.log(apiResponse)
        if(apiResponse.status==201){
          toast.success('Succesfully Registered')
          navigate('/login')
        }else{
          alert(apiResponse.response.data.message)
        }
      }
    } catch (error) {
      console.log(error)
      
    }
  }

const onLoginClick = async()=>{
  try {
     if(userData.email=='' || userData.password==''){
        alert('Please Fill the Form')

      }else{
        let apiResponse = await loginUser(userData)
        console.log(apiResponse)

        if(apiResponse.status==200){
          let token = apiResponse.data.token
          // localStorage.setItem('token',token)
          saveToken(token)
          toast.success('Succesfully Loggedin')
          if(apiResponse.data.isAdmin==true){
            navigate('/admin')
          }else{
            navigate('/')
          }
        }else{
          toast.error(apiResponse.response.data.message)
        }
      }
  } catch (error) {
    console.log(error)
    
  }
}

const decodeToken= async(googleToken)=>{
  console.log(googleToken)
  const decoded = jwtDecode(googleToken);
  console.log(decoded)

  let userName = decoded.name
  let email = decoded.email
  let proPic= decoded.picture

  let payload = {userName,email,proPic}
  let apiResponse = await googleLogin(payload)

  if(apiResponse.status==200){
    let token = apiResponse.data.token
    // localStorage.setItem('token', token)
    saveToken(token)
    toast.success('Succesfully loggedin')
    navigate('/')
  }else{
    toast.error(apiResponse.response.data.message)
  }
}


  return (
    <>
    <div id='loginbg'>

      <div className='min-h-screen flex justify-center items-center px-4'>

        <div className='w-full max-w-sm'>
          <h1 className='text-center text-3xl font-bold'>BOOK STORE</h1>

        <div className='bg-gray-900 text-white w-full mt-5 p-10 rounded-md'>
          <div className='flex flex-col w-full'>
            <div className='flex flex-col items-center mb-5'>
              <div className='rounded-full border border-white w-15 h-15 flex items-center justify-center'>
            <FontAwesomeIcon className='text-3xl' icon={faUser}/>
          </div>
          {
            isFromRegister?<h2 className='text-3xl mt-3'>Register</h2>:<h2 className='text-3xl mt-3'>Login</h2>
          }
            </div>

            
          
            <div className='flex flex-col gap-4'>
              {
              isFromRegister&&<input onChange={(e)=>setUserData({...userData, userName:e.target.value})} type='text' placeholder='User Name' className='bg-white text-gray-800 px-3 py-2 rounded-md w-full'/>
            }
              <input onChange={(e)=>setUserData({...userData, email:e.target.value})}  type='text' placeholder='Email ID' className='bg-white text-gray-800 px-3 py-2 rounded-md w-full'/>
             <input onChange={(e)=>setUserData({...userData, password:e.target.value})}  type='password' placeholder='Password' className='bg-white text-gray-800 px-3 py-2 rounded-md w-full'/>
            </div>
            <div className='flex justify-between'>
              <p className='text-xs tracking-tighter text-yellow-500'>*Never share your password with others</p>
              <Link className='text-xs tracking-tighter underline'>Forget password</Link>
            </div>

            <div className='mb-1'>
              {
                isFromRegister?<button onClick={onRegisterClick} className='bg-green-700 px-3 py-2 rounded-md w-full mt-5 cursor-pointer hover:bg-green-800'>Register</button>:<button onClick={onLoginClick} className='bg-green-700 px-3 py-2 rounded-md w-full mt-5 cursor-pointer hover:bg-green-800'>Login</button>
              }
            </div>

            <div className="flex items-center gap-3 text-sm text-white">
              <div className="flex-1 h-px bg-white/30"></div>
  <span className="tracking-tight">or</span>
  <div className="flex-1 h-px bg-white/30"></div>
            </div>
            <GoogleLogin
  onSuccess={credentialResponse => {
    decodeToken(credentialResponse.credential)
  }}
  onError={() => {
    console.log('Login Failed');
  }}
/>


            {
              isFromRegister?<div className='flex justify-between text-sm'>
              <p>Are you an Existing User?</p>
              <Link to={'/login'} className='text-blue-400 underline'>Login</Link>
            </div>:<div className='flex justify-between text-sm'>
              <p>Are you a New User?</p>
              <Link to={'/register'} className='text-blue-400 underline'>Register</Link>
            </div>
            }
           
          </div>
        </div>
        </div>
      </div>

    </div>
    </>
  )
}

export default Auth