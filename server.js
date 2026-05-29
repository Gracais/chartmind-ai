import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import analyzeRoute from './routes/analyze.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: '25mb' }));

app.get('/', (_, res) => {
  res.json({
    name: 'ChartMind AI',
    status: 'running',
    version: '2.0.0'
  });
});

app.use('/analyze', analyzeRoute);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`ChartMind AI running on port ${PORT}`);
});
