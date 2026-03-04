import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { ClaudeService } from './services/claudeService.js';
import { ImageService } from './services/imageService.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Health Check
app.get('/health', (req, res) => res.json({ status: 'vibe check passed ✅' }));

// CORE API: Generate Meme
app.post('/api/generate-meme', async (req, res) => {
    const { scores, mood } = req.body;

    if (!mood) {
        return res.status(400).json({ error: 'No mood detected' });
    }

    console.log(`🎬 Generating meme for mood: ${mood}`);

    try {
        // Run AI generations in parallel
        const [captions, image] = await Promise.all([
            ClaudeService.generateMemeCaption(mood),
            ImageService.generateMemeImage(mood)
        ]);

        res.json({
            templateId: `${mood}-template-1`,
            mood,
            captionTop: captions[0] || 'ME DISCOVERING',
            captionBottom: captions[1] || 'THE PERFECT MEME VIBE',
            imageUrl: image.url,
            visual: {
                type: image.url.startsWith('data:') ? 'ai-image' : 'emoji',
                prompt: image.prompt
            }
        });

    } catch (error) {
        console.error('Generation Error:', error);
        res.status(500).json({ error: 'The AI brain cell is tired. Please try again later.' });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 MoodMeme Backend running at http://localhost:${PORT}`);
    console.log(`Moods ready for action: happy, stressed, bored, sad, sarcastic, romantic`);
});
