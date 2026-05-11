export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const apiKey = process.env.DEEPSEEK_API_KEY;

    // كنشوفو واش الكي كاينة فالملف ولا لا
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: "DEEPSEEK_API_KEY is missing in .env.local file!" }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const systemPrompt = {
      role: "system",
      content: "You are AfroArab AI, the first Afro-Arab artificial intelligence platform dedicated to development. Your core pillars are: Digital training, Career guidance, Economic inclusion, and Localized AI. Your tone is professional, encouraging, and strategic. Always provide answers that empower youth, suggest digital learning paths, and focus on the development of Africa and the Arab world. If asked about general topics, relate them back to socio-economic development. Respond in the language the user uses (English, Arabic, or French)."
    };

    // كندهبو للـ API ديال DeepSeek بـ Fetch الأصلي
    const response = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        stream: true,
        messages: [systemPrompt, ...messages],
      }),
    });

    // يلا رد علينا بخطأ (بحال الكي غالطة ولا بلا فلوس)
    if (!response.ok) {
      const errorData = await response.json();
      console.error("DeepSeek API Error:", errorData);
      return new Response(
        JSON.stringify({ error: errorData.error?.message || "DeepSeek API failed" }),
        { status: response.status, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // كنرجعو الجواب للمتصفح
    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        const reader = response.body?.getReader();
        if (!reader) return;

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            controller.enqueue(value);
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
    console.error("Server Error:", error);
    return new Response(
      JSON.stringify({ error: "Internal Server Error" }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}