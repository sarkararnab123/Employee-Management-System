import React, { use, useState } from 'react'

const Login = () => {

    const[email,setEmail] = useState('')
    const[Password,setPassword] = useState('')


    const submitHandler =(e)=>{
        e.preventDefault()
        console.log("email is",email)
        console.log("password is",Password)

        setEmail('')
        setPassword('')
    }





  return (
    <div className='flex h-screen w-screen items-center justify-center'>
        <div className='border-2 border-emerald-600 p-20 rounded-xl '>
            <form 
            onSubmit={(e)=>{
                submitHandler(e)
            }}
            
            className='flex flex-col items-center justify-center '>
                <input
                value={email}
                onChange={(e)=>{
                    setEmail(e.target.value)
                }}
                className='border-2 border-emerald-600 rounded-full py-4 px-5 text-xl text-white outline-none placeholder:text-gray-400'type='email' placeholder='Enter your email'>
                </input>
                <input 
                value={Password}
                onChange={(e)=>{
                    setPassword(e.target.value)
                }}
                className=' mt-5 border-2 border-emerald-600 rounded-full py-4 px-5 text-xl text-white outline-none placeholder:text-gray-400'type='text' placeholder='Password'></input>
                <button className=' mt-5 border-none rounded-full py-2 px-27 text-xl text-white outline-none placeholder:text-white bg-emerald-600'>Log In</button>
            </form>
        </div>
    </div>
  )
}

export default Login