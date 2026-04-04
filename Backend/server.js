import app from "./src/app.js";
import connectDB from "./src/config/database.js";
import testAi from "./src/services/ai.services.js";
import http from "http";
import {initSocket} from "./src/sockets/server.socket.js";

connectDB();

const httpServer = http.createServer(app);

initSocket(httpServer);

httpServer.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
})


// testAi()