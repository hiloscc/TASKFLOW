
const express = require('express');
const app = express();

const taskRoutes = require('./routes/taskRoutes');
const logger = require('./middleware/logger');

// JSON verilerini okuyabilmek için
app.use(express.json());

// Gelen istekleri kaydet
app.use(logger);

// Görev API rotaları
app.use('/api/tasks', taskRoutes);

// Ana sayfa kontrolü
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'TASKFLOW API çalışıyor!'
    });
});

// Sunucuyu başlat
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`TASKFLOW API http://localhost:${PORT} adresinde çalışıyor.`);
});
