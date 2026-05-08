require('dotenv').config();
const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => res.send('API running'));

const userRoutes = require('./routes/userRouter');
const debtRoutes = require('./routes/debtRouter');

app.use('/api/users', userRoutes);
app.use('/api/debts', debtRoutes);

module.exports = app;
