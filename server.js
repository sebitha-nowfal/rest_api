import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

// MongoDB connect ചെയ്യുക
mongoose.connect("mongodb://127.0.0.1:27017/rest_api", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.log("❌ DB Connection Error:", err));

// Schema & Model
const postSchema = new mongoose.Schema({
  title: String,
  content: String,
});
const Post = mongoose.model("Post", postSchema);

// Routes
app.get("/getPosts", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

app.post("/addPosts", async (req, res) => {
  const { title, content } = req.body;
  const newPost = new Post({ title, content });
  await newPost.save();
  res.json({ message: "✅ Post added successfully!" });
});

app.delete("/delPosts/:id", async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: "🗑️ Post deleted successfully!" });
});

app.patch("/post/:id", async (req, res) => {
  const updatedPost = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updatedPost);
});

// Start Server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
