# ChartMind AI 2.0

Advanced AI-powered crypto chart analysis assistant.

## Features

- AI chart analysis
- OCR chart text extraction
- RSI/MACD indicator engine
- Trade scoring
- Structured backend architecture
- Gemini AI integration

## Install

```bash
npm install
```

## Run

```bash
npm start
```

## Environment Variables

Create a `.env` file:

```env
GEMINI_API_KEY=your_api_key_here
PORT=3000
```

## API

POST `/analyze`

FormData:

- image

Returns:

- OCR text
- AI market analysis
- trade intelligence
