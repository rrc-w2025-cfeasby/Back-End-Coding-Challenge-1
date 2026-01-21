import express, { Express } from "express";
import { getPlayerById, getAllPlayers, calculatePerformanceRating } from "./services/playerService";

// Initialize Express application
const app: Express = express();

// Define a route
app.get("/", (req, res) => {
    res.send("Hello, World!");
});

// GET /api/v1/health
app.get("/api/v1/health", (req, res) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

// GET /api/v1/players
app.get("/api/v1/players", (req, res) => {
    res.json(getAllPlayers());
});

// GET /api/v1/players/:id
app.get("/api/v1/players/:id", (req, res) => {
    const player_id = parseInt(req.params.id);
    const player = getPlayerById(player_id);

    if (player) {
        res.json(player);
    } else {
        res.status(404).json({ error: `Player ID: ${player_id} not found` });
    }
});

// GET /api/v1/players/:id/performance
app.get("/api/v1/players/:id/performance", (req, res) => {
    const player_id = parseInt(req.params.id);
    const player = getPlayerById(player_id);

    if (player) {
        res.json(calculatePerformanceRating(player));
    } else {
        res.status(404).json({ error: `Player ID: ${player_id} not found` });
    }
});

export default app;