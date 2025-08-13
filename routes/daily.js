const express = require('express');
const router = express.Router();
const Daily = require('../models/Daily');

// 📌 Crear entrada
router.post('/', async (req, res) => {
  try {
    const { title, content } = req.body;
    const newDaily = new Daily({ title, content });
    await newDaily.save();
    res.status(201).json(newDaily);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear entrada' });
  }
});

// 📌 Obtener todas las entradas
router.get('/', async (req, res) => {
  try {
    const allDaily = await Daily.find().sort({ date: -1 });
    res.json(allDaily);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener entradas' });
  }
});

module.exports = router;

