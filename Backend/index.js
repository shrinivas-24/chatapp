import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import userRoutes from './routes/user.routes.js';
import messageRoute from './routes/message.route.js';
import { app, server } from './SocketIO/server.js';

dotenv.config();


// ⭐ CORS should come first
app.use(cors({
  origin: "http://localhost:3001",
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

const PORT = process.env.PORT || 5000;
const URI = process.env.MONGODB_URI;

const connectDB = async () => {
  try {
    await mongoose.connect(URI);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.log("MongoDB connection error:", error);
  }
};

connectDB();

app.use("/api/user", userRoutes);
app.use("/api/message", messageRoute);

app.get('/', (req, res) => {
  res.send('Hello Shri!');
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});