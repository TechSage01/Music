const express = require('express');
const app = express();
const music = require('./music');
const port = 3300;
const cors = require('cors');
app.use(cors());
app.use(cors({
    origin: 'http://localhost:5174'
}));
// Get all music
app.get("/", (req, res) => {
  res.send("Music API is working 🎵");
});

app.get('/music', (req, res) => {
    res.json(music);
});

// Get single music by ID
app.get("/music/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const song = music.find(m => m.id === id);

    if (!song) {
        return res.status(404).json({ error: "Music not found" });
    }

    res.json(song);
});

app.listen(port, () => {
    console.log(`Music API is running on port ${port}`);
});
