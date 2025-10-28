import React, { useContext, useState } from 'react'
import assets from '../assets/assets'

const Loginpage = () => {
  const [currstate, setcurrentstate] = useState("sign up")
  const [fullname, setfullname] = useState("")
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const [bio, setbio] = useState("")
  const [isDataSubmitted, setIsDataSubmitted] = useState(false);
//setting up api 
  const {login}=useContext(AuthContext)

  const onsubmithandler=(event)=>{
    event.preventDefault();
    if(currstate=='sign up' && !isDataSubmitted){
      setIsDataSubmitted(true)
      return;
    }
    login(currstate==="sign up"? 'signup':'login',{fullname,email,password,bio})
  }
  return (
    <div className='min-h-screen bg-cover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl'>

      {/* left side */}
      {isDataSubmitted && <img onClick={()=>setIsDataSubmitted(false)} src={assets.logo_big} className='w-[min(30vw,250px)]' />}
      
      {/* right */}
      <form onSubmit={onsubmithandler} className='border-2 bg-white/8 text-white border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg'>
        <h2 className='font-medium text-2xl flex justify-between items-center'>{currstate}
          <img src={assets.arrow_icon} className='w-5 cursor-pointer' />
        </h2>
        {
          // jab bhi sate singnup hoga tabhi show hoga
          currstate === "sign up" && (<input onChange={(e) => setfullname(e.target.value)} value={fullname} type='text' className='p-2 border border-gray-500 rounded-md focus:outline-none' placeholder='Full Name' required />)
        }
        {
          !isDataSubmitted && (
            <>
              <input onChange={(e) => setemail(e.target.value)} value={email} type="email" placeholder='Email Address' required className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500' />

              <input onChange={(e) => setpassword(e.target.value)} value={password} type="password" placeholder='Password' required className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500' />
            </>
          )
        }
        {
          currstate === "sign up" && isDataSubmitted && (
            <textarea onChange={(e) => setbio(e.target.value)} value={bio}
              rows={4} className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500' placeholder='Provide a Short Bio...'></textarea>
          )
        }
        <button type="submit" className='py-3 bg-gradient-to-r from-purple-400 to-violet-600
text-white rounded-md cursor-pointer '>
          {
            currstate === "sign up" ? "created Account" : "Login Now"


          }
        </button>
        <div className='flex items-center gap-2 text-sm text-gray-500 '>
          <input type='checkbox' />
          <p>Agree to the terms of use & privacy policy </p>

        </div>
        <div className='flex flex-col gap-2'>
          {
            currstate==="sign up"?(
              <p className='text-sm text-gary-600'>Already have an account?  <span onClick={()=>{setcurrentstate("Login"); setIsDataSubmitted(false)}} className='font-medium text-violet-500 cursor-pointer'> Login here</span></p>
            ):(
              <p className='text-sm text-gray-600'>
               Create an account<span onClick={()=>setcurrentstate("sign up") } className='font-medium text-violet-500 cursor-pointer'>Click Here</span>
              </p>
            )
          }

        </div>

      </form>
    </div>
  )
}

export default Loginpage


