const express = require("express");
const axios = require("axios");
const app = express();

app.use(express.json());

// POST /check-player
app.post("/check-player", async (req, res) => {
    try {
        const { game, user_id, server_id } = req.body;

        if (!game || !user_id) {
            return res.status(400).json({ error: "game & user_id required" });
        }

        const bodyData = { game, user_id };
        if (server_id) bodyData.server_id = server_id;

        const response = await axios.post(
            "https://api.g2bulk.com/v1/games/checkPlayerId",
            bodyData,
            { headers: { "Content-Type": "application/json" } }
        );

        return res.json(response.data);

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            error: "Something went wrong",
            detail: err.response?.data || err.message
        });
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
