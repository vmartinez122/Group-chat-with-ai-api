import Groq from 'groq-sdk';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function consultarGroq(pregunta) {
  const completion = await groq.chat.completions.create({
    model: process.env.GROQ_MODEL,
    messages: [{ role: 'user', content: pregunta }],
  });
  return completion.choices[0].message.content;
}