import { io } from "socket.io-client";

let socketInstance = null;

export function initializeSocketConnection() {
    if (!socketInstance) {
        socketInstance = io("http://localhost:3000", {
            withCredentials: true
        });

        socketInstance.on("connect", () => {
            console.log("Connected to socket server", socketInstance.id);
        });
    }
    return socketInstance;
}

export function getSocket() {
    return socketInstance;
}