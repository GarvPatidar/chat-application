import express from "express";
import {proctectRoute } from "../Middleware/auth.js";
import {getMessages,getuserForSidebar,markMessageAsSeen} from "../controllers/messagecontroller.js";
import { sendMessage } from "../conrollers/messagecontroller.js";


const messsageRouter=express.Router();
messsageRouter.get("/user",proctectRoute,getuserForSidebar);
messsageRouter.get("/:id",proctectRoute,getMessages);
messsageRouter.put("/mark/:id",proctectRoute,markMessageAsSeen);
messsageRouter.post("/send/:id",proctectRoute,sendMessage);

export default messsageRouter;
