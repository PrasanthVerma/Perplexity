import nodemailer from "nodemailer";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        type: "OAuth2",
        user: process.env.GOOGLE_USER,
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        refreshToken: process.env.GOOGLE_REFRESH_TOKEN
    }
});

export const sendWelcomeEmail = async (toEmail, username, token) => {

    const url = `${process.env.BASE_URL.trim()}/api/auth/verify-email?token=${token}`;
    try {
        const mailOptions = {
            from: process.env.GOOGLE_USER,
            to: toEmail,
            subject: "Welcome to Perplexity!",
            text: `Hello ${username},\n\nWelcome to Perplexity. Your registration is successful!\nClick here to verify your email: ${url}\n\nBest regards,\nTeam Perplexity`,
            html: `<p>Hello ${username},</p><p>Welcome to Perplexity. Your registration is successful!</p><p><a href="${url}">Click here to verify your email</a></p><p>Best regards,<br>Team Perplexity</p>`
        };

        const result = await transporter.sendMail(mailOptions);
        return result;
    } catch (error) {
        console.error("Error sending email:", error);
    }
};
