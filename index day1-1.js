const express = require("express");
const app = express();
const port = 3000;
app.use(express.json());
require('dotenv').config();
require('./dbConnect')();

console.log(process.env.DB_URL);
// app.get("/", (req, res) => {
//     res.send("Hello World!");
// });

// let users = [
//     {
//         id: 1,
//         name: "John",
//         age: 30
//     },
//     {
//         id: 2,
//         name: "Jane",
//         age: 25
//     }
// ]

app.get("/users", (req, res) => {
    res.json(users);
});

app.get("/users/:id", (req, res) => {
    // console.log(req.params.id);
    const user = users.find(u => u.id == req.params.id);
    // res.json(users);
    res.json(user);
});

app.post("/users", (req, res) => {
    const body = req.body; 
    const newUser = Object.assign(body, {id: users.length + 1});
    users.push(newUser);
    console.log(body);
    res.send("ok");
});

app.put("/users/:id", (req, res) => {

    try{
        const id = req.params.id;
        const body = req.body;
        
        // users = users.map(u => {
        //     if (u.id == id) {
        //         return { ...u, ...body };
        //     }
        //     return u;
        // });

        users = users.map(u => u.id == id ? { ...u, ...body } : u);
        const isError = !users.find(u => u.id == id);
        if (isError) {
            throw new Error(`User with id ${id} not found`);
        }
    
        res.send("User updated");
    }
    catch(e){
        res.status(404).send(e.message );
    }


});

app.delete("/users/:id", (req, res) => {

        // const id = req.params.id;
    // users = users.filter(u => u.id != id);
    // res.send("User deleted");

    try{
        const id = req.params.id;
        const isError = !users.find(u => u.id == id);
        if (isError) {
            throw new Error(`User with id ${id} not found`);
        }
        else
        {
            users = users.filter(u => u.id != id);
            res.send("User deleted");
        }
    }
    catch(e){
        res.status(404).send(e.message );
    }


});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});