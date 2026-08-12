const express = require("express");
const cors = require("cors");
const server = express();

const dotenv = require("dotenv");
const studentRoutes = require("./Routes/studentRoutes");
const authRoutes = require("./Routes/authRoutes");

dotenv.config();

server.use(cors());
server.use(express.json());
server.use("/students", studentRoutes);
server.use("/auth", authRoutes);

const connectDB = require("./Config/databaseConfig");
connectDB(); // Connect to MongoDB

const port = process.env.PORT || 5000;
server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
