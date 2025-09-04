import OpenAI from 'openai';
import  PropertyModel  from '../models/Property';
import { createEmbedding } from '../utils/embed';
import { RequestHandler } from 'express';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generatePropertyEmbeddings() {
  const properties = await PropertyModel.find({});

  for (const prop of properties) {
    const description = `${prop.propertyName}, ${prop.city}, ${prop.state}, ${prop.sizeSqFt} sqft, ${prop.bedrooms} BR, ${prop.bathrooms} BA`;
    const embedding = await createEmbedding(description);

    prop.embedding = embedding;
    await prop.save();
  }
}

export const getSimilarProperties: RequestHandler = async (req, res) => {
    const { city, bedrooms, bathrooms, sizeSqFt } = req.body;
    const queryDesc = `${city}, ${bedrooms} BR, ${bathrooms} BA, ${sizeSqFt} sqft`;
    const queryVec = await createEmbedding(queryDesc);
  
    const similar = await PropertyModel.aggregate([
      {
        $vectorSearch: {
          queryVector: queryVec,
          path: 'embedding',
          numCandidates: 100,
          limit: 5,
          index: 'propertyEmbeddingIndex',
        },
      },
    ]);
  
    res.json({ success: true, similar });
  };

  export const getRentEstimate: RequestHandler = async (req, res) => {
    const { city, bedrooms, bathrooms, sizeSqFt } = req.body;
  
    const desc = `${city}, ${bedrooms} BR, ${bathrooms} BA, ${sizeSqFt} sqft`;
    const queryVec = await createEmbedding(desc);
    const similar = await PropertyModel.aggregate([
        {
            $vectorSearch: {
              queryVector: queryVec,
              path: 'embedding',
              numCandidates: 100,
              limit: 5,
              index: 'propertyEmbeddingIndex',
            },
          },
    ]);
  
    const context = similar.map(p => `- ${p.propertyName}: ${p.bedrooms}BR, ${p.sizeSqFt} sqft, $${p.rentPrice}/mo in ${p.city}`).join('\n');
  
    const prompt = `Given the following rental listings:\n${context}\n\nEstimate a fair rent price for a property with ${desc}`;
    const gptResponse = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
    });
  
    res.json({ success: true, estimate: gptResponse.choices[0].message.content });
  };