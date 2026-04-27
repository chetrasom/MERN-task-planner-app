"use client";

import { useState, useEffect, useRef } from "react";
// Components
import ColorPicker from "./ColorPicker";
// Assets Icons
import { ListCheckIcon } from "lucide-react";
// Toast
import { toast } from "react-toastify";
// API_URL
import API_URL from "@/lib/axios";
// Types
import { Task } from "@/types/task";
import TaskCard from "./TaskCard";

const MainPlanner = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [task, setTask] = useState("");
    const [color, setColor] = useState("gray");
    const [loading, setLoading] = useState(false);

    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const res = await API_URL.get("/tasks");
                setTasks(res.data)
            } catch (error) {
                console.error(error);
            }
        };

        fetchTasks();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!task) {
            toast.error("អ្នកត្រូវតែបញ្ចូលភារកិច្ចមួយជាមុនសិន", {
                style: {
                    background: "#030712",
                    color: "tomato",
                    fontSize: "16px",
                    borderRadius: "8px",
                }
            });

            inputRef.current?.focus();

            return;
        }

        try {
            setLoading(true);

            const res = await API_URL.post("/tasks", {
                task: task,
                color: color,
                taskDone: false,
            });

            // console.log("Task created", res.data);

            setTasks((prev) => [res.data, ...prev]);

            setTask("");
            setColor("gray");

            toast.success("Task created successfully 🚀");
            inputRef.current?.focus();
        } catch (error) {
            toast.error("Failed to create task ❌");
            console.log("Error create task", error);
        } finally {
            setLoading(false);
        }

    };

    const handleDelete = async (id: string) => {
        try {
            const isConfirmed = window.confirm(
            "Are you sure you want to delete this task?"
            );

            if (!isConfirmed) return; // ✅ stop here if cancel

            await API_URL.delete(`/tasks/${id}`);

            setTasks((prev) => prev.filter((task) => task._id !== id));

            toast.success("Task deleted 🗑️");
        } catch (error) {
            console.log("Delete error:", error);

            toast.error("Failed to delete task ❌");
        }
    };

    const updateMarkAsDone = async (id: string, currentStatus: boolean) => {
    try {
        const res = await API_URL.put(`/tasks/${id}`, {
            taskDone: !currentStatus,
        });

        setTasks((prev) =>
            prev.map((task) =>
                task._id === id ? { ...task, taskDone: res.data.taskDone } : task
            )
        );

        toast.success(
            res.data.taskDone ? "Task completed 🎉" : "Task marked as pending ⏳"
        );
    } catch (error) {
        console.log("Update error:", error);
        toast.error("Failed to update task ❌");
    }
    };

    const handleClearAll = async () => {
        try {
            const isConfirmed = window.confirm(
            "Are you sure you want to delete ALL tasks?"
            );

            if (!isConfirmed) return;

            await API_URL.delete("/tasks");

            setTasks([]); // clear UI instantly

            toast.success("All tasks cleared 🧹");
        } catch (error) {
            console.log("Clear all error:", error);
            toast.error("Failed to clear tasks ❌");
    }
    };

    return (
        <main className='bg-gray-900 min-h-screen w-full flex items-center justify-center text-white py-50 px-10'>
            <div className='w-275 rounded overflow-hidden'>
                {/* Header */}
                <div className='bg-gray-800 w-full h-fit p-5 flex items-center justify-between gap-5'>
                    <div>
                        <h1 className='text-2xl font-bold mb-2'>
                            កម្មវិធី​រៀបចំ​កិច្ចការ
                        </h1>
                        <p className='text-sm text-zinc-400'>
                            {/* Use this app to manage your tasks and stay organized. */}
                            ប្រើកម្មវិធីនេះដើម្បីគ្រប់គ្រងកិច្ចការរបស់អ្នក និងរក្សារបៀបរៀបរយ។
                        </p>
                    </div>
                    <div>
                        <ListCheckIcon className="w-10 h-10 text-gray-400" />
                    </div>
                </div>

                {/* Form */}
                <form 
                    onSubmit={handleSubmit}
                    className="mt-3 w-full bg-gray-800 rounded overflow-hidden flex justify-between gap-4 p-5">

                    <input 
                        ref={inputRef}
                        type="text"
                        placeholder="បញ្ចូលភារកិច្ច..."
                        value={task}
                        onChange={(e) => setTask(e.target.value)}
                        className="w-full bg-gray-900 text-white outline-none border rounded border-gray-600 px-4 py-3"
                    />

                    {/* Colors picker */}
                    <ColorPicker value={color} onChange={setColor} />

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="block w-full max-w-1/6 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded"
                    >
                        {loading ? "កំពុងកង្កើត..." : "បង្កើតកិច្ចការថ្មី"}
                    </button>

                </form>

                {/* Tasks List */}
                <ul className="mt-3 w-full flex flex-col gap-2">
                    {tasks.length === 0 ? (
                        <p className="text-zinc-500 text-sm text-center mt-4">
                            មិនទាន់មានកិច្ចការនៅឡើយទេ។ បង្កើតកិច្ចការដំបូងរបស់អ្នក 🚀
                        </p>
                    ) : (
                        tasks.map((task) => (
                            <TaskCard 
                                key={task._id} 
                                task={task} 
                                onDelete={handleDelete}
                                onToggleDone={updateMarkAsDone}
                            />
                        ))
                    )}
                </ul>

                {/* Delete all lists */}
                <div className="mt-5 flex justify-end">
                    <button
                        onClick={handleClearAll}
                        disabled={tasks.length === 0}
                        className={`px-4 py-2 rounded transition cursor-pointer ${
                        tasks.length === 0
                            ? "bg-gray-700 cursor-not-allowed"
                            : "bg-red-500 hover:bg-red-600"
                        }`}
                    >
                        លុបកិច្ចការទាំងអស់
                    </button>
                </div>
            </div>
        </main>
    )
}

export default MainPlanner
