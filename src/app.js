// app.js
const express = require('express');
const { add, subtract, multiply, divide, modulus } = require('./sum'); // changed from './calculator'

const app = express();
app.use(express.json());

app.get('/add', (req, res) => {
  const { a, b } = req.query;
  res.json({ result: add(Number(a), Number(b)) });
});

app.get('/subtract', (req, res) => {
  const { a, b } = req.query;
  res.json({ result: subtract(Number(a), Number(b)) });
});

app.get('/multiply', (req, res) => {
  const { a, b } = req.query;
  res.json({ result: multiply(Number(a), Number(b)) });
});

app.get('/divide', (req, res) => {
  const { a, b } = req.query;
  try {
    res.json({ result: divide(Number(a), Number(b)) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/modulus', (req, res) => {
  const { a, b } = req.query;
  try {
    res.json({ result: modulus(Number(a), Number(b)) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = app;
