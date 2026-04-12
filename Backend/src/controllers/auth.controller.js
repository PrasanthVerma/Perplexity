import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { sendWelcomeEmail } from "../services/email.services.js";
import jwt from "jsonwebtoken";
import redisClient from "../config/redis.js";

async function registerController(req, res) {

    const { username, email, password } = req.body;

    const userAlreadyExists = await userModel.findOne({ $or: [{ email }, { username }] });

    if (userAlreadyExists) {
        return res.status(409).json({ message: "User already exists" });
    }

    const user = await userModel.create({
        username,
        email,
        password
    });

    const token = jwt.sign(
        {
            id: user._id,
            email: user.email,
        }, process.env.JWT_SECRET.trim());
    res.cookie("token", token)

    await sendWelcomeEmail(email, username, token);

    return res.status(201).json({ message: "User registered successfully" });
}


async function loginController(req, res) {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    const { verified } = req.body



    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
        {
            id: user._id,
            email: user.email,
        }, process.env.JWT_SECRET.trim());

    res.cookie("token", token);

    return res.status(200).json({ message: "Login successful", user: { username: user.username, email: user.email }, token });
}

async function verifyEmailController(req, res) {
    const { token } = req.query;
    console.log(token)
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET.trim());
        const user = await userModel.findOne({ email: decoded.email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.verified = true;
        await user.save();
        const html = `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Email Verified</title>
                <style>
                    body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
                    h1 { color: #4CAF50; }
                </style>
            </head>
            <body>
                <h1>Email Verified</h1>
                <p>Your email has been successfully verified. You can now log in to your account.</p>
            </body>
            </html>
        `;

        return res.type('html').send(html);
    } catch (error) {
        console.error("Verification error:", error.message || error);
        return res.status(400).json({ message: "Invalid or expired token", details: error.message || "Unknown error" });
    }
}

async function getMeController(req, res) {
    const token = req.cookies.token || (req.headers.authorization && req.headers.authorization.split(' ')[1]);

    if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET.trim());
        const user = await userModel.findOne({ email: decoded.email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({ user: { username: user.username, email: user.email, verified: user.verified } });
    } catch (error) {
        return res.status(401).json({ message: "Invalid token" });
    }
}

async function logoutUserController(req, res) {
    try {
        const token = req.cookies.token;
        
        if (!token) {
            return res.status(400).json({ message: "No token provided" });
        }

        res.clearCookie("token");

        const decoded = jwt.decode(token);

        await redisClient.set(`bl_${token}`, "blacklisted", "EX", 60 * 60);

        return res.status(200).json({
            message: "User Logged out Successfully"
        });
    } catch (error) {
        return res.status(500).json({ message: "Error logging out", error: error.message });
    }
}

export default {
    registerController,
    verifyEmailController,
    loginController,
    getMeController,
    logoutUserController
};