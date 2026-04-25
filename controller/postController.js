const Post = require('../dbSchema');

exports.getPosts = (async  (req, res) => {
    try {{
        const posts = await Post.find();
        res.render('posts', {posts});
    }}
    catch (e) {
        res.status(500).send(e.message);
    }
});

exports.getPost = (async  (req, res) => {
    try {
        const id = req.params.id
        const post = await Post.findById(id)
        if (!post) return res.status(404).json({ message: `Post is not found!` })
        res.json({ post })
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong!' })
    }
});

exports.newPost = (async (req, res) => {
    res.render('../views/create-post');
});

exports.createPost = (async (req, res) => {
    const body = req.body; 
    if (!body.title || !body.description) {
        return res.status(400).json({ message: "Title and description are required" });
    }
    if (!body.title.trim() || !body.description.trim()) {
        return res.status(400).json({ message: "Title and description cannot be empty" });
    }
    const newPost = new Post(body);
    await newPost.save();
    // res.json({message: `${newPost.title} successfully created on ${new Date()}!`});
    res.redirect('/posts');
});

exports.updatePost = (async  (req, res) => {
    try {{
        const id = req.params.id;
        const post = await Post.findById(id);
        res.render("update-post", {post});
    }}
    catch (e) {
        res.status(500).send(e.message);
    }
});

exports.putPost = (async (req, res) => {

    try{
        const id = req.params.id;
        const body = req.body;

        await Post.findByIdAndUpdate(id, body);
        const isError = !Post.findById(id);
        if (isError) {
            throw new Error(`ID ${id} not found`);
        }
        // res.send(`ID ${id} updated on ${new Date()}`);
        res.redirect('/posts');
    }
    catch(e){
        res.status(404).send(e.message );
    }
});

exports.deletePost = (async (req, res) => {

    try{

        const id = req.params.id;
        const isError = !Post.findById(id);
        if (isError) {
            throw new Error(`ID ${id} not found!`);
        }
        else
        {
            await Post.findByIdAndDelete(id);
            // res.send(`ID ${id} deleted on ${new Date()}`);
            res.redirect('/posts');
        }
    }
    catch(e){
        res.status(500).send(e.message );
    }
});