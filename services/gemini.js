import fetch from 'node-fetch';

export async function analyzeChart(base64Image, extraData = {}) {

  const prompt = `
You are ChartMind AI, an elite crypto technical analyst.

Analyze the uploaded trading chart.

Return:
- Trend direction
- Market structure
- Support and resistance levels
- RSI interpretation
- MACD momentum
- Candlestick patterns
- Trade setup
- Risk/reward analysis
- Confidence score
- Risk warnings
- Multi-timeframe bias

Extra chart data:
${JSON.stringify(extraData, null, 2)}
`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{
          parts: [
            {
              inline_data: {
                mime_type: 'image/png',
                data: base64Image
              }
            },
            {
              text: prompt
            }
          ]
        }]
      })
    }
  );

  const data = await response.json();

  return data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No analysis generated';
}
