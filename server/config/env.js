import dotenv from 'dotenv';
dotenv.config();

export const env = {
    ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    STABILITY_API_KEY: process.env.STABILITY_API_KEY,
    STABILITY_API_HOST: process.env.STABILITY_API_HOST || 'https://api.stability.ai',
    STABILITY_MODEL: process.env.STABILITY_MODEL || 'stable-diffusion-xl-1024-v1-0',
    AI_IMAGE_GATE_RATIO: parseFloat(process.env.AI_IMAGE_GATE_RATIO || '0.5')
};
