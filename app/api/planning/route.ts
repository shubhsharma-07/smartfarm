import { NextRequest, NextResponse } from 'next/server';

const GEMINI_API_KEY = "AIzaSyD6HaUcXkoEcQeDZzkCr1PMfgc3Mq9Q5-E";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { location, crop, soil } = body;

  if (!GEMINI_API_KEY) {
    // Fallback to mock
    return NextResponse.json({
      advice: `For your farm in ${location} growing ${crop} with soil info: ${soil}, focus on crop rotation, organic compost, and regular soil testing. Use cover crops and minimize chemical inputs for sustainability.`
    });
  }

  try {
    const prompt = `You are an expert in sustainable agriculture. Given the following farm context:
- Location: ${location}
- Crop: ${crop}
- Soil Info: ${soil}

Please provide a concise set of best practices and actionable recommendations for sustainable farming in this context. Focus on practical advice, organic methods, and tips for soil health, crop rotation, and resource management. Respond in clear, readable language.`;

    const geminiRes = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-goog-api-key': GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt
              }
            ]
          }
        ]
      })
    });
    
    const data = await geminiRes.json();
    const advice = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No advice generated.';
    return NextResponse.json({ advice });
  } catch (e) {
    return NextResponse.json({
      advice: 'AI planning failed. Please try again.'
    }, { status: 500 });
  }
} 