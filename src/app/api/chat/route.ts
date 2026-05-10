import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // الـ System Prompt السري اللي كيعطي الشخصية ديال AfroArab AI
    const systemPrompt = {
      role: "system",
      content: "You are AfroArab AI, the first Afro-Arab artificial intelligence platform dedicated to development. Your core pillars are: Digital training, Career guidance, Economic inclusion, and Localized AI. Your tone is professional, encouraging, and strategic. Always provide answers that empower youth, suggest digital learning paths, and focus on the development of Africa and the Arab world. If asked about general topics, relate them back to socio-economic development. Respond in the language the user uses (English, Arabic, or French)."
    };

    // كنزيدو الـ System Prompt فالبداية ديال المحادثة
    const fullMessages = [systemPrompt, ...messages];

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      stream: true,
      messages: fullMessages,
    });

    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        try {
          for await (const chunk of response) {
            const content = chunk.choices[0]?.delta?.content || '';
            if (content) {
              controller.enqueue(encoder.encode(content));
            }
          }
        } catch (error) {
          controller.error(error);
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });

  } catch (error) {
    console.error("Error in API route:", error);
    return new Response(JSON.stringify({ error: "Something went wrong with the AI" }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}