import express from 'express';
import multer from 'multer';
import fs from 'fs';

import { analyzeChart } from '../services/gemini.js';
import { extractChartText } from '../services/ocr.js';

const router = express.Router();

const upload = multer({
  dest: 'uploads/'
});

router.post('/', upload.single('image'), async (req, res) => {

  try {

    if (!req.file) {
      return res.status(400).json({
        error: 'No image uploaded'
      });
    }

    const ocrText = await extractChartText(req.file.path);

    const base64Image = fs.readFileSync(req.file.path, {
      encoding: 'base64'
    });

    const analysis = await analyzeChart(base64Image, {
      ocrText
    });

    fs.unlinkSync(req.file.path);

    return res.json({
      success: true,
      ocrText,
      analysis
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      error: error.message
    });
  }
});

export default router;
      
