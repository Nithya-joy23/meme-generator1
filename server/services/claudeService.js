import Anthropic from '@anthropic-ai/sdk';
import { env } from '../config/env.js';

const MOOD_TONES = {
    happy: "hyper-excited, high energy, early 2010s tumblr enthusiasm",
    stressed: "exhausted, chaos-coded, 4th cup of coffee vibes",
    bored: "unbothered, dry, staring into the abyss energy",
    sad: "melancholic, slightly dramatic but relatably soft",
    sarcastic: "witty, elite tier irony, chronic scrolling energy",
    romantic: "soft, wholesome but lowkey delusional vibes"
};

const MOOD_FALLBACKS = {
    happy: ["me seeing my food arrive", "SEROTONIN UNLOCKED 🎉"],
    stressed: ["brain.exe has stopped working", "SEND HELP (and coffee)"],
    bored: ["staring at the ceiling", "for the 47th time today"],
    sad: ["it's giving main character sadness", "ngl kinda thriving tho"],
    sarcastic: ["oh wow, great, cool, love that", "*slow clap*"],
    romantic: ["me writing 'hey' for 20 minutes", "sending it 😌"],
};

export class ClaudeService {
    static get anthropic() {
        if (!this._anthropic) {
            this._anthropic = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY || 'placeholder' });
        }
        return this._anthropic;
    }

    static async generateMemeCaption(mood, context = '') {
        const toneDirective = MOOD_TONES[mood] || MOOD_TONES.happy;

        const prompt = `
      You are a Gen Z meme caption writer. Write a meme caption for the "${mood}" mood.
      Mood Tone: "${toneDirective}"
      ${context ? `Additional Context: "${context}"` : ''}

      Rules:
      - Max 2 lines.
      - Max 100 characters per line.
      - Use lowercase mostly, but ALL CAPS sparingly for emphasis.
      - Output ONLY the caption text. 
      - If 2 lines, separate them with a newline.
    `;

        try {
            const response = await this.anthropic.messages.create({
                model: 'claude-3-5-sonnet-latest',
                max_tokens: 150,
                messages: [{ role: 'user', content: prompt }],
                system: "You are an expert at writing viral Gen Z memes. You speak in a casual, witty, and relatable tone.",
            });

            const content = response.content[0].text.trim();
            return content.split('\n').filter(l => l.trim() !== '');
        } catch (error) {
            console.warn('Claude API unavailable, using mood fallback captions');
            return MOOD_FALLBACKS[mood] || ["WHEN THE VIBE IS TOO COMPLICATED", "FOR THE AI TO COMPREHEND"];
        }
    }
}
