import express from "express"; //es6
import mongoose from "mongoose";
import userModel from "./model/userModel.js";
// import signupUserModel from "./signupUserModel.js";
import bcrypt from "bcrypt";

const app = express();

// nodejs body read nh karta he usko read karwany k liye yeh use hota he
app.use(express.json()); //middleware to parse JSON request body

// Mongo DB connection
const uri = "mongodb+srv://admin:admin@cluster0.yi7ycg8.mongodb.net/";
mongoose.connect(uri);
mongoose.connection.on("connected", () => {
  console.log("Connected to MongoDB");
});

mongoose.connection.on("error", (err) => {
  console.log("Error connecting to MongoDB", err);
});

app.post("/api/v1/singup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(404).json({ message: "All fields are required" });
    }
    const encriptedPassword = await bcrypt.hash(password, 10);

    let Object = {
      name: name,
      email: email,
      password: encriptedPassword,
    };

    const savedUser = await userModel.create(Object);
    res.json(savedUser);

    return res.status(200).json({
      message: "All fields are required",
      status: "success",
      data: savedUser,
    });
  } catch (err) {
    res.status(404).json({ message: err + "Error saving user to database" });
  }
});

app.post("/api/v1/singin", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!email || !password) {
      return res.status(404).json({ message: "All fields are required" });
    }

    const userEmail = await userModel.findOne({ email });

    if (!userEmail) {
      res.status(404).json({
        message: "Invalid email & password",
        status: "error",
      });
      return;
    }

    const isPasswordValid = await bcrypt.compare(password, userEmail.password);

    if (!isPasswordValid) {
      return res.status(404).json({ message: "Invalid password" });
    }

    return res.status(200).json({
      message: "Login successful",
      status: "success",
      data: userEmail,
    });
  } catch (err) {
    res.status(404).json({ message: err + "Error saving user to database" });
  }
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
