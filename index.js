const express = require("express");
const app = express();
const port = 5000;
// const Post = require('./dbSchema');
const methodOverride = require('method-override');
const postRouter = require("./routers/postRouter");
const userRouter = require("./routers/userRouter")

require('dotenv').config();
require('./dbConnect')();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static(__dirname + "/public"));
app.use('/bootstrap', express.static(__dirname + '/node_modules/bootstrap/dist'));
app.use(methodOverride('_method'));

// app.get("/", (req, res) => {
//     res.render("index");
// });

app.use(postRouter);
app.use(userRouter);


app.listen(port, () => {
    console.log(`Sample app at port ${port}`);
});