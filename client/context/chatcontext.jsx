import {  createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./Authcontext";
import toast from "react-hot-toast";
import { data } from "react-router-dom";

export const ChatContext=createContext();

export const ChatProvider=({children})=>{
    const [messages,setMessages]=useState([]);
    const [users,setusers]=useState([]);
    const [selecteduser,setselecteduser]=useState(null)
    const[unseenmessages,setunseenmessages]=useState({})

    const {socket,axios}=useContext(AuthContext);
   //functions to get all users for side bars
   const getUsers=async()=>{
    try{
        const {data}=await axios.get("/api/messages/users");
        if(data.success){
            setusers(data.users);
            setunseenmessages(data.unseenmessages)
        }

    }
    catch(error){
toast.error(data.message)
    }
   }


   //funcction to get messages for selected users 
   const getMessages=async (userId)=>{
    try{
          const {data}=await axios.get(`/api/messages/${userId}`);
          if(data.success){
            setMessages(data.messages)
          }


    }
    catch(error){
   toast.error(error.message)
    }
   }

   //fucnctions to send messages to selected users
   const sendMessage=async(messageData)=>{
   try{
 const {data}=await axios.post(`/api/messages/send/${selecteduser._id}`,messageData);
 if(data.success){
    setMessages((prevMessages)=>[...prevMessages,data.newMessage])
 }
 else{
    toast.error(error.message);
 }
   }
   catch(error){
     toast.error(error.message);
   }

   }

   //function to subscribe to messages for selected suers 

   const subscribetomessages=async ()=>{
    if(!socket)return ;

    socket.on("newMessage",(newMessage)=>{
        if(selecteduser && newMessage.senderId ===selecteduser._id){
            newMessage.seen=true;
            setMessages((prevMessages)=>[...prevMessages,newMessage]);
            axios.put(`/api/messages/mark/${newMessage._id}`);
        }
        else{
            setunseenmessages((prevunseenmessages)=>({
                ...prevunseenmessages,[newMessage.senderId]:
                prevunseenmessages[newMessage.senderId] ? prevunseenmessages[newMessage.senderId]+1:1

            }))
        }
    })
   }

   //function to unsubsribe from messsages

   const unsubscribeFromMessages = ()=>{
    if(socket)socket.off("newMessage");
   }
   useEffect(()=>{
    subscribetomessages();
    return ()=> unsubscribeFromMessages();
    
   },[socket,selecteduser])

    const value={
        messages,
        users,
        selecteduser,
        getUsers,
       getMessages,
        sendMessage,
        setselecteduser,
        unseenmesaages,
        setunseenmessages


   }
    return (
        <ChatContext.Provider  value={value}> 
            {children}
        </ChatContext.Provider>
    )
}