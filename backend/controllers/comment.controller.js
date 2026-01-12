import { Comment } from "../models/comment.model.js";

/* ADD COMMENT */
export const addComment = async (req, res) => {
  try {
    const comment = await Comment.create({
      blog: req.params.blogId,
      user: req.user.id,
      text: req.body.text
    });

    res.status(201).json(comment);
  } catch (err) {
    res.status(400).json({ message: "Error adding comment" });
  }
};

/* GET COMMENTS BY BLOG */
export const getCommentsByBlog = async (req, res) => {
  try {
    const comments = await Comment.find({ blog: req.params.blogId })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(comments);
  } catch {
    res.status(400).json({ message: "Error fetching comments" });
  }
};

/* DELETE COMMENT */
export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (comment.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await comment.deleteOne();
    res.status(200).json({ message: "Comment deleted" });
  } catch {
    res.status(400).json({ message: "Error deleting comment" });
  }
};
