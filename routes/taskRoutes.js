import express from "express";
import Task from "../models/Task.js";
import isLoggedIn from "../middleware/isLoggedIn.js";

const router = express.Router();



// ======================
// ALL TASKS
// ======================

router.get("/tasks", isLoggedIn, async (req, res) => {
  try {

    // Only logged-in user's tasks

    const tasks = await Task.find({
      author: req.user._id,
    });

    res.render("tasks/index", {
      tasks,
      title: "All Tasks",
    });

  } catch (err) {
    console.log(err);

    res.send("Failed to load tasks");
  }
});



// ======================
// CREATE FORM
// ======================

router.get("/tasks/new", isLoggedIn, (req, res) => {

  res.render("tasks/new", {
    title: "Create Task",
  });

});



// ======================
// CREATE TASK
// ======================

router.post("/tasks", isLoggedIn, async (req, res) => {

  try {

    const newTask = new Task(req.body);

    // Attach task to logged-in user

    newTask.author = req.user._id;

    await newTask.save();

    res.redirect("/tasks");

  } catch (err) {

    console.log(err);

    res.send("Task creation failed");

  }

});



// ======================
// EDIT FORM
// ======================

router.get("/tasks/:id/edit", isLoggedIn, async (req, res) => {

  try {

    const task = await Task.findOne({
      _id: req.params.id,
      author: req.user._id,
    });

    if (!task) {
      return res.send("Task not found");
    }

    res.render("tasks/edit", {
      task,
      title: "Edit Task",
    });

  } catch (err) {

    console.log(err);

    res.send("Failed to load edit page");

  }

});



// ======================
// UPDATE TASK
// ======================

router.post("/tasks/:id/update", isLoggedIn, async (req, res) => {

  try {

    await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        author: req.user._id,
      },
      req.body
    );

    res.redirect("/tasks");

  } catch (err) {

    console.log(err);

    res.send("Task update failed");

  }

});



// ======================
// DELETE TASK
// ======================

router.post("/tasks/:id/delete", isLoggedIn, async (req, res) => {

  try {

    await Task.findOneAndDelete({
      _id: req.params.id,
      author: req.user._id,
    });

    res.redirect("/tasks");

  } catch (err) {

    console.log(err);

    res.send("Task delete failed");

  }

});



export default router;