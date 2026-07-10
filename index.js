const express = require('express');
const connectDB = require("./config/database");
const path = require('path');
const Task = require('./models/task');
const app = express();

connectDB();

app.set("view engine","ejs")
app.use(express.static("public"))
app.use(express.urlencoded({ extended: true }));

app.get('/', async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 }); 
    res.render("list", { tasks });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching tasks");
  }
});

app.get('/add', (req,res) =>{
    res.render("add")
})

app.get('/update/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).send("Task not found");
    }
    res.render("update", { task });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching task");
  }
});

app.post('/add', async (req, res) => {
  try {
    const { title, description } = req.body;

    await Task.create({ title, description });

    res.redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error adding task");
  }
});

app.post('/update/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    await Task.findByIdAndUpdate(id, { title, description });

    res.redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error updating task");
  }
});

app.get('/delete/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Task.findByIdAndDelete(id);
    res.redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error deleting task");
  }
});

app.listen(3000, () =>{
    console.log("Server is running on the port 3000")
})
