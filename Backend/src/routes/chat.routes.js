import chatContoller from "../controllers/chat.controller.js";
import {authUser} from "../middleware/auth.middleware.js";
import { Router } from "express";

const chatRoutes = Router();


chatRoutes.post("/message", authUser, chatContoller.messageController)

export default chatRoutes