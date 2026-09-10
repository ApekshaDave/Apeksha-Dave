import { NextResponse } from 'next/server';
import { getBotResponse, APEKSHA_SYSTEM_PROMPT } from '@/lib/knowledgeBase';

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;

    // If Groq API Key is present, query Groq Llama 3.3 model!
    if (apiKey) {
      try {
        const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: 'llama-3.3-70b-versatile',
            messages: [
              { role: 'system', content: APEKSHA_SYSTEM_PROMPT },
              { role: 'user', content: message },
            ],
            temperature: 0.5,
            max_tokens: 300,
          }),
        });

        if (groqRes.ok) {
          const data = await groqRes.json();
          const reply = data?.choices?.[0]?.message?.content;
          if (reply) {
            return NextResponse.json({ reply, source: 'groq' });
          }
        }
      } catch (e) {
        console.warn('Groq API call failed, falling back to knowledge base:', e);
      }
    }

    // Fallback engine: Instant keyword matching knowledge base
    const reply = getBotResponse(message);
    return NextResponse.json({ reply, source: 'knowledge_base' });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    );
  }
}
