import mongoose from "mongoose";
import express from "express";
import { Todo } from "./models/Todo.js";

const app = express();
const port = 3000;

mongoose.connect("mongodb://localhost:27017/todo")
  .then(() => {
    console.log("Connected to MongoDB");

    app.get('/', async (req, res) => {
      const todo = new Todo({
        title: "Hey first todo",
        desc: "Description of this todo",
        isDone: false
      });
      await todo.save();
      res.send('Todo saved successfully!');
    });

    app.listen(port, () => {
      console.log(`Example app listening on port ${port}`);
    });
  })
  .catch(err => console.error("MongoDB connection error:", err));
