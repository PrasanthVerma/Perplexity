import { sendWelcomeEmail } from "./src/services/email.services.js";

async function test() {
    try {
        console.log("Trying to send email...");
        const result = await sendWelcomeEmail("test@example.com", "TestUser", "sample-token-123");
        console.log("Result:", result);
    } catch (e) {
        console.error("Caught error:", e);
    }
}

test();
