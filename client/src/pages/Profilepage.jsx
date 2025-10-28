import React, { useState } from 'react'
import assets from '../assets/assets'
import{useNavigate} from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '../../context/Authcontext'

const Profilepage = () => {
  const {authUser,updateprofile}=useContext(AuthContext)
  const [selectedimage,setselectedimage]=useState(null)
  const navigate=useNavigate();
  const [name,setname]=useState(authUser.fullName)
  const[bio,setBio]=useState(authUser.bio)
  //ye browser ka defualt bheviour prevnt akrega mtlb browerswr form submit hone ke baad reload nhi krega
  const handleSubmit= async(e)=>{
    e.preventDefault();
    if(!selectedimage){
      await updateprofile({fullName: name,bio});
     navigate('/');
     return;
    }
    const render=new FileReader();
    render.readAsDataURL(selectedimage);
    render.onload=async ()=>{
      const base64image=render.result;
      await updateprofile({profilePic:base64image,fullName:name,bio});
      navigate('/');
    }
 
  }
  return (
    <div className='min-h-screen bg-cover bg-n0-repeat flex items-center justify-center'>
      <div className='w-5/6 max-w-2xl backdrop-blur-2xl text-gray-300 border-2 border-gray-600 flex items-center justify-between max-sm:flex-col-reverse'>
        <form  onSubmit={handleSubmit} className='flex flex-col gap-3 p-10 flex-1' >
          <h3 className='text-lg'>
            Profile Details
          </h3>
          <label htmlFor='avatar' className='flex items-center gap-3 cursor-pointer'>
          <input onChange={(e)=>setselectedimage(e.target.files[0])} type="file" id="avatar" accept=".png,.jpeg,.jpg" hidden/>
          <img src={selectedimage ? URL.createObjectURL(selectedimage):assets.avatar_icon} className={`w-12 h-12 ${selectedimage &&'rounded-full'}`}/>
          upload profile image
          </label>
          <input onChange={(e)=>setname(e.target.value)} value={name} type="text" required placeholder='your Name ' className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500'/>
          <textarea onChange={(e)=>setBio(e.target.value)} value={bio}  placeholder='write profile bio 'required className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500'rows={4}></textarea>
          <button type="submit" className='bg-gradient-to-r from-purple-400 to-violet-600 text-white  p-2 rounded-full text-lg cursor-pointer'>Save</button>
        </form>
        <img src={authUser  ?.profilePic || assets.logo_icon} className={`max-w-44 aspect-square rounded-full mx-10 max-sm:mt-10 ${selectedimage &&'rounded-full'}`}/>
      </div>
      
    </div>
  )
}

export default Profilepage
