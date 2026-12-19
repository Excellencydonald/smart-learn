
export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Use POST to ask the tutor." });
  }

  const body = req.body || {};
  const question = typeof body.question === "string" ? body.question.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim().slice(0, 80) : "General";

  if (!question) return res.status(400).json({ error: "Please enter a question." });
  if (question.length > 1200) return res.status(400).json({ error: "Keep your question under 1,200 characters." });

  try {
    const modelsResponse = await fetch("https://oai.aihorde.net/v1/models", {
      signal: AbortSignal.timeout(15000)
    });

    if (!modelsResponse.ok) throw new Error("Models unavailable");

    const modelsData = await modelsResponse.json();
    const model = modelsData.data?.find((item: any) => item?.id);

    if (!model) throw new Error("No models online");

    const response = await fetch("https://oai.aihorde.net/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer 0000000000",
        "Content-Type": "application/json",
        "X-Title": "SMART LEARN"
      },
      signal: AbortSignal.timeout(55000),
      body: JSON.stringify({
        model: model.id,
        messages: [
          {
            role: "system",
            content: "You are SMART LEARN, a patient school study tutor. Explain accurately in age-appropriate language, use clear examples and steps, and admit uncertainty. Never ask students for private information."
          },
          {
            role: "user",
            content: `Subject: ${subject}\nQuestion: ${question}`
          }
        ],
        max_tokens: 550,
        temperature: 0.5
      })
    });

    const data = await response.json();
    const answer = data.choices?.[0]?.message?.content;

    if (!response.ok || typeof answer !== "string" || !answer.trim()) {
      throw new Error("AI unavailable");
    }

    return res.status(200).json({ answer: answer.trim() });
  } catch {
    return res.status(503).json({
      error: "The free AI service is busy or unavailable. Please try again shortly."
    });
  }
}
