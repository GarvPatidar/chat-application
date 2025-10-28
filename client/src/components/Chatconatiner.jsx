import React, { useContext, useEffect, useState } from 'react'
import assets, { messagesDummyData } from '../assets/assets'
import { formatMessageTime } from '../Lib/utils'
import { useRef } from 'react';
import { ChatContext } from '../../context/chatcontext';
import { AuthContext } from '../../context/Authcontext';
import toast from "react-hot-toast";


const Chatconatiner = () => {

  const { messages, selecteduser, setselecteduser, sendMessage, getMessages } = useContext(chatcontext)
  const { authuser, onlineUsers } = useContext(AuthContext)

  const scrollEnd = useRef()
  const [input, setinput] = useState('');
  const handlesendmessage = async (e) => {
    e.preventDefault();
    if (input.trim() === "") return null;
    await sendMessage({ text: input.trim() });
    setinput("")
  }
  //handle sending an immage
  const handlesendImage = async (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith("image/")) {
      toast.error("select an image file")
    }
    const reader = new FileReader();
    reader.onloadend = async () => {
      await sendMessage({ image: reader.result })
      e.target.value = ""
    }
    reader.readAsDataURL(file)
  }

useEffect(() => {
  if (selecteduser?._id) {
    getMessages(selecteduser._id);
  }
}, [selecteduser]);


  useEffect(() => {
    if (scrollEnd.current && messages) {
      scrollEnd.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])
  return selecteduser ? (
    <div className='h-full overflow-scroll relative backdrop-blur-lg'>
      {/* header hai ye */}
      <div className='flex items-center gap-3 py-3 mx-4 border-b border-stone-500 '>
        <img src={selecteduser.profilePic || assets.avatar_icon} className='w-8 rounded-full ' />
        <p className='flex-1 text-lg text-white flex items-center gap-2'>{selecteduser.fullName}
          {onlineUsers.includes(selecteduser._id) &&
          (<span className='w-2 h-2 rounded-full bg-green-500'></span>)}
        </p>
        <img onClick={() => setselecteduser(null)} src={assets.arrow_icon} className='md:hidden max-w-7 ' />

        <img src={assets.help_icon} className='md:hidden max-w-5 ' />
      </div>
      {/* code for teh chat */}
      <div className='flex flex-col items-center justify-center gap-2 text-gray-500 bg-white/10 max-md:hidden'>
        {
          messages.map((msg, index) => (
            <div key={index} className={`flex items-end gap-2 justify-end ${msg.senderId !== authuser._id && 'flex-row-reverse'}`}>
              {
                msg.image ? (<img src={msg.image} className='max-w-[230px] border border-gray-700 rounded-lg overflow-hidden mb-8' />) : (<p className={`p-2 max-w-[200px] md:text-sm font-light rounded-lg mb-8 break-all bg-violet-500/30 text-white ${msg.senderId === authuser._id ? 'rounded-br-none' : 'rounded-bl-none'}`}>{msg.text}</p>)
              }
              <div className='text-center text-xs'>
                <img src={ msg.senderId === authuser._id
      ? authuser.profilePic || assets.avatar_icon
      : selecteduser.profilePic || assets.avatar_icon } className='w-7 rounded-full' />
                <p className='text-gray-500'>{formatMessageTime(msg.createdAt)}</p>
              </div>
            </div>
          ))
        }
        <div ref={scrollEnd}>

        </div>
        {/* this is for butttom area for chat fields */}
        <div className='absolute bottom-0 left-0 right-0 flex items-center gap-3 p-3'>
          <div className='flex-1 flex items-center bg-gray-100/12 px-3 rounded-full '>
            <input onChange={(e) => setinput(e.target.value)} value={input} onKeyDown={(e) => e.key === "Enter" ? handlesendmessage(e) : null} type="text" placeholder="send a message" className='flex-1 text-sm p-3 border-none rounded-lg outline-none text-white placeholder-gray-400 ' />
            <input onChange={handlesendImage} type="file" id='image' accept='image/png,image/jpeg' hidden />
            <label htmlFor="image">
              <img src={assets.gallery_icon} className='w-5 mr-2 cursor-pointer' />
            </label>
          </div>
          <img onClick={handlesendmessage} src={assets.send_button} className='w-7 cursor-pointer' />
        </div>

      </div>
    </div>
  ) : (
    <div className='flex flex-col items-center justify-center gap-2 text-gray-500 bg-white/10 max-md:hidden '>
      <img onClick={handlesendmessage} src={assets.logo_icon} className='max-w-16' />
      <p className='text-lg font-medium text-white '>Chat Anytime,anywhere</p>
    </div>
  )
}

export default Chatconatiner
