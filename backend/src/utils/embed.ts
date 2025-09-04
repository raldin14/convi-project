import { OpenAI } from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY as string });

export async function createEmbedding(text: string) {
    const result = await openai.embeddings.create({
      input: text,
      model: 'text-embedding-3-small',
    });
    return result.data[0].embedding;
  }