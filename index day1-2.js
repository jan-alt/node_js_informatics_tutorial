const express = require("express");
const app = express();
const port = 3000;
app.use(express.json());
require('dotenv').config();
require('./dbConnect')();
const User = require('./users');

// console.log(process.env.DB_URL);

app.get("/users", async  (req, res) => {
    try {{
        const users = await User.find();
        res.json(users);
    }}
    catch (e) {
        res.status(500).send(e.message);
    }
});

app.post("/users", async (req, res) => {
    const body = req.body; 
    const newUser = new User(body);
    await newUser.save();
    res.json({message: `User ${newUser.name} successfully created on ${new Date()}!`});
});

app.put("/users/:id", async (req, res) => {

    try{
        const id = req.params.id;
        const body = req.body;

        await User.findByIdAndUpdate(id, body);
        const isError = !User.findById(id);
        if (isError) {
            throw new Error(`User with id ${id} not found`);
        }
        res.send(`User with ID ${id} updated on ${new Date()}`);
    }
    catch(e){
        res.status(404).send(e.message );
    }


});

app.delete("/users/:id", async (req, res) => {

    try{

        const id = req.params.id;
        const isError = !User.findById(id);
        if (isError) {
            throw new Error(`User with id ${id} not found!`);
        }
        else
        {
            await User.findByIdAndDelete(id);
            res.send(`User with id ${id} deleted on ${new Date()}`);
        }
    }
    catch(e){
        res.status(500).send(e.message );
    }
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});