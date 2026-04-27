const mongoose = require("mongoose");

const TaskSchema = mongoose.Schema({
    task: {
        type: String,
        required: [true, "Task field is required"],
    },
    taskDone: {
        type: Boolean,
        default: false,
    },
    color: {
        type: String,
        enum: ["red", "green", "blue", "yellow", "pink", "gray", "orange"],
        default: "gray",
    }
},
{   timestamps: true }
);

const Task = mongoose.model("Task", TaskSchema);

module.exports = Task;