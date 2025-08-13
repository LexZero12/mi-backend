const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors());

app.use(express.json());

// DB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Conectado a MongoDB'))
    .catch(err => console.error('❌ Error de conexión a MongoDB', err));

// Rutas
const dailyRoutes = require('./routes/daily');
app.use('/api/daily', dailyRoutes);

app.get('/', (req, res) => {
    res.send('Pulse Diario Backend funcionando 🚀');
});

app.get('/api/test', (req, res) => {
  res.json({ message: 'Frontend conectado al backend 🚀' });
});


// Start server
app.listen(process.env.PORT, () => {
    console.log(`Servidor escuchando en puerto ${process.env.PORT}`);
});
