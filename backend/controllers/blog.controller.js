import { Blog } from "../models/blog.model.js";

/* GET ALL BLOGS */
export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().populate("author", "name email");
    res.status(200).json(blogs);
  } catch {
    res.status(500).json({ message: "Error fetching blogs" });
  }
};

/* GET SINGLE BLOG */
export const getblog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("author", "name");
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.status(200).json(blog);
  } catch {
    res.status(400).json({ message: "Invalid blog ID" });
  }
};

/* CREATE BLOG */
export const createBlog = async (req, res) => {
  try {
    const blog = await Blog.create({
      ...req.body,
      author: req.user.id
    });
    res.status(201).json(blog);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/* UPDATE BLOG */
export const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    if (blog.author.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const updated = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updated);
  } catch {
    res.status(400).json({ message: "Error updating blog" });
  }
};

/* DELETE BLOG */
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    if (blog.author.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await blog.deleteOne();
    res.status(200).json({ message: "Blog deleted" });
  } catch {
    res.status(400).json({ message: "Error deleting blog" });
  }
};

export const updateLikes = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    blog.likes += 1; // increment
    await blog.save();

    res.status(200).json({
      message: "Like added",
      likes: blog.likes
    });
  } catch (err) {
    res.status(400).json({ message: "Error updating likes" });
  }
};

