import { NextResponse } from 'next/server';
import { MoodCategory } from '@/lib/types/mood';

// This would normally be handled by Claude / Anthropic SDK
const MOCK_CAPTIONS: Record<MoodCategory, { top: string; bottom: string }[]> = {
    happy: [
        { top: "When the code finally builds", bottom: "On the first try without errors" },
        { top: "Me after one (1) social interaction", bottom: "Social battery: 100%" }
    ],
    stressed: [
        { top: "Deadlines exist", bottom: "Me: I simply do not see them" },
        { top: "My 47 open tabs", bottom: "Watching me open one more" }
    ],
    bored: [
        { top: "Me staring at the wall", bottom: "It's more interesting than this meeting" },
        { top: "Day 4 of doing absolutely nothing", bottom: "I'm thriving" }
    ],
    sad: [
        { top: "When you finish a 10/10 show", bottom: "What do I do with my life now?" },
        { top: "Me listening to sad music", bottom: "To feel even sadder for no reason" }
    ],
    sarcastic: [
        { top: "Oh, you're an expert?", bottom: "Please, tell me more things I didn't ask" },
        { top: "I'm not arguing", bottom: "I'm just explaining why I'm right" }
    ],
    romantic: [
        { top: "If they wanted to", bottom: "They would. No cap." },
        { top: "POV: You found your person", bottom: "Energy: Unmatched" }
    ]
};

export async function POST(req: Request) {
    try {
        const { mood, answers } = await req.json();

        // 1. Simulate AI delay
        await new Promise(r => setTimeout(r, 2000));

        // 2. Select a random caption for the mood
        const options = MOCK_CAPTIONS[mood as MoodCategory] || MOCK_CAPTIONS.happy;
        const selected = options[Math.floor(Math.random() * options.length)];

        // 3. Return the response
        return NextResponse.json({
            templateId: `${mood}-template-1`,
            captionTop: selected.top,
            captionBottom: selected.bottom,
            imageUrl: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?q=80&w=1000" // Placeholder
        });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to generate meme' }, { status: 500 });
    }
}
