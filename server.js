import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import analyzeRoute from './routes/analyze.js';

dotenv.config();

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());

app.use(express.json({
  limit: '25mb'
}));

// Serve static files from root
app.use(express.static(__dirname));

// Serve index.html
app.get('/', (_, res) => {
  res.sendFile(
    path.join(__dirname, 'index.html')
  );
});

app.use('/analyze', analyzeRoute);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(
    `ChartMind AI running on port ${PORT}`
  );
});
