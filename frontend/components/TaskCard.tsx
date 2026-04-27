"use client";

import React from "react";
import { Trash2Icon, CheckCircleIcon } from "lucide-react";
import { formatDate } from "@/utils/formatDate";

export type TaskColor =
    | "red"
    | "green"
    | "blue"
    | "yellow"
    | "pink"
    | "gray"
    | "orange";

export interface Task {
    _id: string;
    task: string;
    taskDone: boolean;
    color: TaskColor;
    createdAt: string;
    updatedAt: string;
}

const colorMap: Record<TaskColor, string> = {
    red: "border-red-400",
    green: "border-green-400",
    blue: "border-blue-400",
    yellow: "border-yellow-400",
    pink: "border-pink-400",
    gray: "border-gray-400",
    orange: "border-orange-400",
};

const textColorMap: Record<TaskColor, string> = {
    red: "text-red-400",
    green: "text-green-400",
    blue: "text-blue-400",
    yellow: "text-yellow-400",
    pink: "text-pink-400",
    gray: "text-gray-400",
    orange: "text-orange-400",
};

const getColorClass = (color: TaskColor) => {
    return colorMap[color] || "border-gray-400";
};

interface TaskCardProps {
    task: Task;
    onDelete: (id: string) => void;
    onToggleDone: (id: string, current: boolean) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onDelete, onToggleDone }) => {
    const date = formatDate(task.createdAt);

    return (
        <li className="bg-gray-950 w-full rounded px-6 py-5 flex justify-between items-start">
        
            {/* LEFT SECTION */}
            <div className={`border-l-4 pl-3 rounded-md ${getColorClass(task.color)}`}>
                <p className={`text-white font-medium ${task.taskDone ? "line-through text-gray-500" : ""}`}>
                    {task.task}
                </p>

                <div className="mt-2 text-sm text-zinc-400">
                    <span>Created On: </span>

                    <span className={`font-semibold ${textColorMap[task.color]}`}>
                        {date.weekday}
                    </span>

                    <span className={`ml-1 ${textColorMap[task.color]}`}>
                        {date.full} - {date.time}
                    </span>
                </div>
            </div>

            {/* RIGHT SECTION (status) */}
            <div className="flex items-center gap-3">
                <button
                    onClick={() => onDelete(task._id)}
                    aria-label="Delete task"
                    className="text-red-500 hover:text-red-400 transition"
                >
                    <Trash2Icon className="w-5 h-5" />
                </button>

                <button
                    aria-label="Mark as complete"
                    onClick={() => onToggleDone(task._id, task.taskDone)}
                    className="text-gray-400 hover:text-green-400 transition cursor-pointer"
                >
                    <CheckCircleIcon className={`w-5 h-5 transition ${
                        task.taskDone ? "text-green-400" : "text-gray-400"
                    }`} />
                </button>
            </div>
        </li>
    );
};

export default TaskCard;