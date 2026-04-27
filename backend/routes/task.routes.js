const express = require("express");
const router = express.Router();
const { getAllTasks, createTask, getTaskById, updateTask, deleteTask, deleteAllTasks } = require("../controllers/task.controllers");

router.route("/").get(getAllTasks);
router.route("/").post(createTask);
router.route("/").delete(deleteAllTasks);
router.route("/:id").get(getTaskById);
router.route("/:id").put(updateTask);
router.route("/:id").delete(deleteTask);

module.exports = router;