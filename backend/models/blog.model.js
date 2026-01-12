import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  coverImage: String,
  tags: [String],
  status: { type: String, enum: ["draft", "published"], default: "draft" },
  likes: { type: Number, default: 0 },
  views: { type: Number, default: 0 }
}, { timestamps: true });

export const Blog = mongoose.model("Blog", blogSchema);
