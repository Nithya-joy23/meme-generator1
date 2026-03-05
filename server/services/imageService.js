import axios from 'axios';
import OpenAI from 'openai';
import { env } from '../config/env.js';

export class ImageService {
    static get openai() {
        if (!this._openai) {
            this._openai = new OpenAI({ apiKey: env.OPENAI_API_KEY || 'placeholder' });
        }
        return this._openai;
    }

    static async generateMemeImage(mood) {
        const prompt = `
      A funny internet meme illustration in the style of "${mood}" mood.
      No text in the image. Flat, high-quality cartoon/webcomic style.
      Consistent character design. Clean lines, vibrant but limited color palette.
    `.trim();

        try {
            if (env.STABILITY_API_KEY) {
                return await this.generateWithStability(prompt);
            }
        } catch (error) {
            console.warn('Stability AI failed, falling back to DALL-E');
        }

        try {
            if (env.OPENAI_API_KEY) {
                return await this.generateWithDalle(prompt);
            }
        } catch (error) {
            console.error('Both Image AI services failed');
        }

        // Return a default emoji or placeholder if all AI fails
        return { url: '', prompt: 'Fallback to Emoji' };
    }

    static async generateWithStability(prompt) {
        const response = await axios.post(
            `${env.STABILITY_API_HOST}/v1/generation/${env.STABILITY_MODEL}/text-to-image`,
            {
                text_prompts: [{ text: prompt, weight: 1 }],
                cfg_scale: 7,
                height: 1024,
                width: 1024,
                steps: 30,
                samples: 1,
            },
            {
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    Authorization: `Bearer ${env.STABILITY_API_KEY}`,
                },
            }
        );

        const base64 = response.data.artifacts[0].base64;
        return {
            url: `data:image/png;base64,${base64}`,
            prompt
        };
    }

    static async generateWithDalle(prompt) {
        const response = await this.openai.images.generate({
            model: 'dall-e-3',
            prompt,
            n: 1,
            size: '1024x1024',
        });

        return {
            url: response.data[0].url || '',
            prompt
        };
    }
}
