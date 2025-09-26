// //mongodb return and saves data in BSON Binary JSON
// //mongoose is odm, to connect our server with mongodb
// const express = require("express")
// const mongoose = require("mongoose")
// const app = express();
// const Blogs = require("./model/blog")
// const Users = require("./model/user")
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }))
// app.post("/blogs",async (req, res) => {
//     let { title, body,userId } = req.body
//     let userexist=await user.findById(userId);
//     if(userexist) {
//         // console.log(title, body);
//         // res.send("Got it")
//         let newBlog = new Blogs({
//             title: title,
//             body: body,
//             date: Date.now(),
//             userId: userId
//         })
//         await newBlog.save()
//         userexist.blogs.push(newBlog._id)
//         await userexist.save();
//         res.json({
//             success: true,
//             data: newBlog,
//             message: "Blog added successfully"
//         })
//     }
// })


// app.post("/users", async(req, res)=>{
//     let {email, username, password} = req.body

//     let newUser = new Users({
//         email: email,
//         username: username,
//         password: password
//     })
//     await newUser.save();
//     res.json({
//         success: true,
//         data: newUser,
//         message: "User added successfully"
//     })
// })

// app.get("/blogs", async (req, res)=>{
//     let allblog = await Blogs.find();  // returns all data
//     res.json({
//         success: true,
//         data: allblog
//     })
// })

// app.get("/blogs/:id", async (req, res)=>{
//     let {id} = req.params
//     let blog = await Blogs.findOne({_id:id});
//     res.json({
//         success: true,
//         data: blog
//     })
// })

// app.get("/users", async(req, res)=>{
//     let allUsers = await Users.find();
//     res.json({
//         success: true,
//         data: allUsers
//     })
// })

// app.get("/users/:id", async(req, res)=>{
//     let {id} = req.params
//     let user = await Users.findOne({_id:id});
//     res.json({
//         success: true,
//         data: user
//     })
// })

// app.listen(4455, () => {
//     console.log("Server started")
// })

// mongoose.connect('mongodb://127.0.0.1:27017/g26DB')
//     .then(() => console.log("Connected!"));


// // make user Schema, email, username, password
// // add user route, all user get, single user get  /users\

// //delete blog 

// app.delete("/blogs/:blogId",async(req,res)=>{
//     let {blogId} = req.params;
//     let {userId} = req.body;
//     let blogExist = await Blogs.findById(id);
//     success:false;
//     message:"Blog desent exist"
// })
// if(|blogExist.userId| =userId)return res.json({
//     success:false,
//     message:"you are not authorized to delete this blog"
// })
// await Blogs.findByIdAndDelete(id);
// let userExist = await user.findById(userId);
// let blogs=userExist
// routes/auth.js
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js"; // Your mongoose User model

const router = express.Router();

// POST /login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Validate password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Generate JWT
    const token = jwt.sign(
      { userId: user._id }, // Payload
      process.env.JWT_SECRET, // Secret key
      { expiresIn: "1h" } // Token expiry
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;
