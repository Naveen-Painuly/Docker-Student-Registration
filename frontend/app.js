
const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 3000;

// Flask backend address
const BACKEND_URL =
    process.env.BACKEND_URL || "http://localhost:5000";

// Middleware to read JSON requests
app.use(express.json());

// Serve frontend HTML, CSS and JavaScript files
app.use(express.static(path.join(__dirname, "public")));

// Frontend health check
app.get("/health", (req, res) => {
    res.json({
        status: "success",
        message: "Node.js frontend is running!"
    });
});

// Forward registration request to Flask backend
app.post("/api/register", async (req, res) => {
    try {
        const response = await fetch(
            `${BACKEND_URL}/api/register`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(req.body)
            }
        );

        const data = await response.json();

        res.status(response.status).json(data);

    } catch (error) {
        console.error("Backend connection error:", error.message);

        res.status(502).json({
            status: "error",
            message: "Unable to connect to Flask backend."
        });
    }
});

// Start Express server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Frontend server running on port ${PORT}`);
    console.log(`Flask backend URL: ${BACKEND_URL}`);
});
