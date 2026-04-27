const express = require("express");
const app = express();

const dotENV = require("dotenv");
dotENV.config();

const connectDB = require("./config/db");
const taskRoutes = require("./routes/task.routes");
const cors = require("cors");


/* ========================================== */

// Middleware
app.use(cors({
    origin: "http://localhost:3000", // Next.js frontend
    credentials: true,
}));

app.use(express.json());

// Route
app.get('/', (req, res) => {
    res.send("Basic express server app")
});

app.use("/api/tasks", taskRoutes);

// Start server
const PORT = process.env.PORT || 5000;

const start = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server is listening on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.log(error)
    }
    
};

start();