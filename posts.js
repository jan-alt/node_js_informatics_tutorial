const express = require("express");
const app = express();
const port = 3000;
app.use(express.json());

let items = [
    {
        id: 1,
        item_id: "12191601-AL-E03",
        item_cat: "ALCOHOL OR ACETONE BASED ANTISEPTICS",
        specification: "ALCOHOL, Ethyl,  1 Gallon",
        price_catalogue: 451.36
    },
    {
        id: 2,
        item_id: "12191601-AL-E04",
        item_cat: "ALCOHOL OR ACETONE BASED ANTISEPTICS",
        specification: "ALCOHOL, Ethyl, 500 mL",
        price_catalogue: 50.96
    },
    {
        id: 3,
        item_id: "60121534-ER-P01",
        item_cat: "ARTS AND CRAFTS EQUIPMENT AND ACCESSORIES AND SUPPLIES",
        specification: "ERASER, plastic/rubber",
        price_catalogue: 9.36
    },
]

app.get("/items", (req, res) => {
    res.json(items);
});

app.get("/item/:id", (req, res) => {
    try{
        const id = req.params.id;
        const item = items.find(u => u.id == id);
        if (!item) {
            throw new Error(`Item with ID ${id} not found!`);
        }
        res.json(item);
    }
    catch(e){
        res.status(404).send(e.message );
    }
});

app.post("/item", (req, res) => {
    const body = req.body;
    const { specification, item_id } = body;  

    const isError = items.find(u => u.specification === specification && u.item_id === item_id);

    if (isError) {
        return res.status(400).send(`Item with specification "${specification}" and item_id "${item_id}" already exists!`);
    } else {
        const newItem = Object.assign({ id: items.length + 1 }, body);
        items.push(newItem);
        const currentDate = new Date();
        const formattedDate = currentDate.toLocaleString();
        res.send(`New item added to list on ${formattedDate}!`);
    }
});


app.put("/item/:id", (req, res) => {

    try{
        const id = req.params.id;
        const body = req.body;

        items = items.map(u => u.id == id ? { ...u, ...body } : u);
        const isError = !items.find(u => u.id == id);
        if (isError) {
            throw new Error(`Item with ID ${id} not found!`);
        }
    
        const currentDate = new Date();
        const formattedDate = currentDate.toLocaleString();  
        res.send(`Item with ID ${id} updated on ${formattedDate}`);
    }
    catch(e){
        res.status(404).send(e.message );
    }
});

app.delete("/item/:id", (req, res) => {

    try{
        const id = req.params.id;
        const isError = !items.find(u => u.id == id);
        if (isError) {
            throw new Error(`Item with ID ${id} not found!`);
        }
        else
        {
            items = items.filter(u => u.id != id);
            const currentDate = new Date();
            const formattedDate = currentDate.toLocaleString();  
            res.send(`Selected item deleted on ${formattedDate}`);
        }
    }
    catch(e){
        res.status(404).send(e.message );
    }


});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});