import express from 'express';
import {
  getAllBlogs,
  getblog,
  createBlog,
  updateBlog,
  deleteBlog,
  updateLikes
} from '../controllers/blog.controller.js';
import { authenticateToken } from '../middlewares/jwt.middleware.js';

const blogRouter = express.Router();

blogRouter.get('/', authenticateToken, getAllBlogs);
blogRouter.get('/:id', authenticateToken, getblog);
blogRouter.post('/', authenticateToken, createBlog);
blogRouter.put('/:id', authenticateToken, updateBlog);
blogRouter.delete('/:id', authenticateToken, deleteBlog);
// like route
blogRouter.patch('/:id/like', authenticateToken, updateLikes);

export default blogRouter;
