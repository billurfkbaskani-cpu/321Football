
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

app.get("/api/football/status", (req, res) => {
    res.json({
        success: true,
        message: "3 2 1 FOOTBALL API çalışıyor!"
    });
});

app.get("/api/football/teams", async (req, res) => {
    try {
        const response = await fetch(
            "https://v3.football.api-sports.io/teams?league=39&season=2025",
            {
                headers: {
                    "x-apisports-key": process.env.API_FOOTBALL_KEY
                }
            }
        );

        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Futbol verileri alınamadı."
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("3 2 1 FOOTBALL server çalışıyor:", PORT);
});
