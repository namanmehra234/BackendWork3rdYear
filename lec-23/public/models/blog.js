import express from "express";
import Blog from "../models/Blog.js";
import { jsLogin } from "../middleware/jsLogin.js";

const router = express.Router();

// Create blog (Protected)
router.post("/", jsLogin, async (req, res) => {
  try {
    const { title, content } = req.body;
    const blog = new Blog({ title, content, author: req.userId });
    await blog.save();
    res.status(201).json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all blogs
router.get("/", async (req, res) => {
  const blogs = await Blog.find().populate("author", "name email");
  res.json(blogs);
});

export default router;

