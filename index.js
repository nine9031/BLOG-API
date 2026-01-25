const express = require("express");
require("dotenv").config();
const cors = require("cors");
const mongoose = require("mongoose");
const e = require("cors");
const userRouter = require("./routers/user.router");
const postRouter = require("./routers/post.router");

const app = express();
const PORT = process.env.PORT || 5000;  
const BASE_URL = process.env.BASE_URL;
const DB_URL = process.env.DB_URL;

app.use(cors({ origin: BASE_URL, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.send("<h1>Welcome to SE NPRU Blog Restful API</h1>");
});

app.use(cors({
  origin:["http://localhost:5173","127.0.0.1:5173", BASE_URL],
  methods:["GET","POST","PUT","DELETE"],
  allowedHeaders:["Content-Type","Authorization","x-access-token"]
}))

// const upload = multer({ storage: multer.memoryStorage() });
// app.use(upload.single("file"));

if (!DB_URL) {
  console.error("DB_URL is missing. Please set it in the .env file....");
} else {
  mongoose
    .connect(DB_URL)
    .then(() => {
      console.log("MongoDB connected successfully.");
    })
    .catch((error) => {
      console.error("MongoDB connection error", error);
    });
}

//use Router
app.use("/api/v1/user", userRouter);
app.use("/api/v1/post", postRouter);

app.listen(PORT, () => {
  console.log("Server is running on http://localhost:" + PORT);
});