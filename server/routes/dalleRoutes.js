import express from 'express';
import * as dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const router = express.Router();

const openAiKey = (process.env.OPENAI_API_KEY || process.env.OPEN_API_KEY || '').trim();
if (!openAiKey) {
  throw new Error('Missing OpenAI API key. Set OPENAI_API_KEY or OPEN_API_KEY.');
}

const openai = new OpenAI({
  apiKey: openAiKey,
});

router.route('/').get((req, res) => {
  res.send('Hello from DALL-E!');
});

router.route('/').post(async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required.' });
    }

    const aiResponse = await openai.images.generate({
      model: 'gpt-image-1',
      prompt,
      size: '1024x1024',
    });

    const image = aiResponse.data?.[0]?.b64_json || aiResponse.data?.[0]?.url;
    if (!image) {
      console.error('OpenAI returned no image data:', aiResponse);
      return res.status(500).json({ error: 'No image returned from OpenAI.' });
    }

    res.status(200).json({ photo: image });
  } catch (error) {
    console.error('DALL-E route error:', error);
    const detail = error?.response?.data || error?.message || 'Failed to generate image';
    res.status(500).json({ error: detail });
  }
});

export default router;