import React, { useEffect } from 'react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { AdminLogin } from './../Redux/Reducer/Login'

const Login = () => {

  const [email,setEmail] = useState('')
  const [password,setPass] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const {error , message } = useSelector(state => state.admin)

  const handleSubmit = ()=>{
    console.log(email , password)
    dispatch(AdminLogin({email , password}))

    // if(message){
    //   navigate('/dashboard')
    // }
  }

 useEffect(() => {
  if (error) {
    console.log(error)
  }

  if (message) {
    console.log(message)
    navigate('/dashboard')
  }
}, [error, message])


  return (  
    <>
     <div className="flex justify-center ">

<div className="container w-full h-screen  flex flex-col  items-center ">
    <h1 className="text-3xl mx-5"> Admin Page</h1>

    <div className="box">
      <div>
      <span>Email </span>
      <input type="text" onChange={(e)=> setEmail(e.target.value)} value={email}/>
      </div>
      <div>
      <span>Password </span>
      <input type="password" onChange={(e)=> setPass(e.target.value)} value={password}/>
      </div>
      
    </div>
    <button onClick={handleSubmit}>Submit</button>
</div>
</div>
    </>
  )
}

export default Login