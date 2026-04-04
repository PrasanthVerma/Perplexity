import { Router } from "express";
import { validateRegister } from "../validators/auth.validator.js";
import controllers from "../controllers/auth.controller.js";

const authRoutes = Router();

authRoutes.post("/register", validateRegister, controllers.registerController);
authRoutes.post("/login", controllers.loginController);
authRoutes.get("/verify-email", controllers.verifyEmailController);
authRoutes.get("/getMe", controllers.getMeController);

export default authRoutes;
