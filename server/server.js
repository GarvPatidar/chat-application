import express from "express";
import "dotenv/config";
import cors from "cors";
import http from "http";
import { connect } from "http2";
import { connectDB } from "./lib/db.js";
import userRouter from "./Routes/userroutes.js";
import messsageRouter from "./Routes/meesageroutes.js";

import { Server, Socket } from "socket.io";
import User from "./models/User.js";
//craete expreess app using http server 
const app=express();
//explicty hhtp webserver createion
const server=http.createServer(app)

// Ye ek Socket.IO server bana raha hai jo hmare existing HTTP server ke upar chalega.
export const io=new Server(server,{
    cors: {
        origin:"*"

    }
})
 //store online suers  
 export const userSocketMap={};//{userId:socket id}

 //Socket.io connectio handler 
 io.on("connection",(socket)=>{
    const userId=socket.handshake.query.userId;
    console.log("user connnected",userId);
    if(userId) userSocketMap[userId]=socket.id;

    //emmit online users to allc coonected clients 
    io.emit("getOnlineUsers",Object.keys(userSocketMap));
    socket.on("disconnect",()=>{
        console.log("user Disconnected ",userId);
        delete userSocketMap[userId];
        io.emit("getOnlineUsers",Object.keys(userSocketMap))
    })

 })

//middle ware setup
app.use(express.json({limit:"4mb"}));
app.use(cors());//all orign allowe

///route setup
app.use("/api/status",(req,res)=>res.send("server is live"));

app.use("/api/auth",userRouter);//all teh api are setup from here

app.use("/api/messages",messsageRouter)

//connect to mongo db
await connectDB();

const PORT=process.env.PORT || 5000; //env value code ke bhar rakhte hai sensitive

server.listen(PORT,()=>console.log("server is running on port:" +PORT ) 
);