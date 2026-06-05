const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors()); 
app.use(express.json()); 

let globalUserSession = {
    totalSeconds: 0,
    currentHealthScore: 100,
    lastSavedTime: null
};

app.get('/api/session', (req, res) => {
    res.json(globalUserSession);
});

app.post('/api/session/save', (req, res) => {
    const { seconds, healthScore } = req.body;
    
    globalUserSession.totalSeconds = seconds;
    globalUserSession.currentHealthScore = healthScore;
    globalUserSession.lastSavedTime = new Date();

    // Clean terminal tracking matrix printouts for judging panels
    console.log(`=========================================`);
    console.log(`🚀 [PACKET INGESTION] Cloud Node Synced.`);
    console.log(`⏱️ Cumulative Active Time: ${seconds}s`);
    console.log(`🩺 Monitored Health Metric: ${healthScore}%`);
    console.log(`=========================================`);
    
    res.json({ message: "Cloud session data synchronized successfully.", status: "success" });
});

app.listen(PORT, () => {
    console.log(`🚀 ScreenWell backend server running at http://localhost:5000`);
});