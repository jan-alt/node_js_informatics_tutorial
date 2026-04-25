const express = require('express');
const { getPosts,  getPost, newPost, createPost, updatePost, deletePost, putPost } = require('../controller/postController');
const postRouter = express.Router();

postRouter.get("/posts", getPosts);
postRouter.get("/post/:id", getPost);
postRouter.get("/create-post", newPost);
postRouter.post("/post", createPost);
postRouter.get("/update-post/:id", updatePost);
postRouter.put("/post/:id", putPost);
postRouter.delete("/post/:id", deletePost);

module.exports = postRouter