import { Server } from 'socket.io'
import http from 'http'
import express from 'express'

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "http://localhost:3001",
        methods: ["GET", "POST"]
    }
})

// real time message 

export const getRecevierSocketId=(receiverId)=>{
    return users[receiverId];
}

const users = {}
// used to listen events on server side
console.log("hi")
io.on("connection", (socket) => {
    console.log("a user connected", socket.id)
    const userId = socket.handshake.query.userId;
    if (userId) {
        users[userId] = socket.id // storing mongoid with socketid
        console.log(users)
    }
    // to send message to all connected users
    io.emit("getOnlineUsers", Object.keys(users));

    // used to listen client side events emiited by server side (server & client on both works)
    socket.on("disconnect", () => {
        console.log("user disconnected", socket.id)
        delete users[userId];
        io.emit("getOnlineUsers", Object.keys(users));

    })
})

export { io, server, app }