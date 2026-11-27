
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Sunucu kontrolü
app.get("/api/football/status", (req, res) => {
    res.json({
        success: true,
        message: "3 2 1 FOOTBALL API çalışıyor!"
    });
});

// Eski API-Football bağlantısı
app.get("/api/football/teams", async (req, res) => {
    try {
        const key = process.env.API_FOOTBALL_KEY;

        if (!key) {
            return res.status(500).json({
                success: false,
                message: "API-Football anahtarı bulunamadı."
            });
        }

        const response = await fetch(
            "https://v3.football.api-sports.io/teams?league=39&season=2024",
            {
                headers: {
                    "x-apisports-key": key
                }
            }
        );

        const data = await response.json();
        res.status(response.status).json(data);

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "API-Football bağlantı hatası."
        });
    }
});

// Yeni football-data.org bağlantısı
app.get("/api/football-data/competitions", async (req, res) => {
    try {
        const token = process.env.FOOTBALL_DATA_TOKEN;

        if (!token) {
            return res.status(500).json({
                success: false,
                message: "Football-data token bulunamadı."
            });
        }

        const response = await fetch(
            "https://api.football-data.org/v4/competitions",
            {
                headers: {
                    "X-Auth-Token": token
                }
            }
        );

        const data = await response.json();

        res.status(response.status).json(data);

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Football-data bağlantı hatası."
        });
    }
});

// Sunucuyu başlat
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("3 2 1 FOOTBALL server çalışıyor:", PORT);
});
