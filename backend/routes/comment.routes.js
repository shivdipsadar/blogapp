import express from "express";
import {
  addComment,
  getCommentsByBlog,
  deleteComment
} from "../controllers/comment.controller.js";
import { authenticateToken } from "../middlewares/jwt.middleware.js";

const commentRouter = express.Router();

// add comment
commentRouter.post('/:blogId', authenticateToken, addComment);

// get comments of a blog
commentRouter.get('/:blogId', getCommentsByBlog);

// delete comment
commentRouter.delete('/:id', authenticateToken, deleteComment);

export default commentRouter;
