import { MoodCategory, MoodScore } from "../types/mood";

export function detectMood(scores: MoodScore): MoodCategory {
    let highestMood: MoodCategory = 'happy';
    let highestScore = -Infinity;

    const moods: MoodCategory[] = [
        'happy', 'stressed', 'bored', 'sad', 'sarcastic', 'romantic'
    ];

    moods.forEach(mood => {
        if (scores[mood] > highestScore) {
            highestScore = scores[mood];
            highestMood = mood;
        }
    });

    return highestMood;
}

export const MOOD_DETAILS: Record<MoodCategory, { label: string; emoji: string; color: string }> = {
    happy: { label: "Happy / Excited", emoji: "😆", color: "var(--color-mood-happy-start)" },
    stressed: { label: "Stressed / Overwhelmed", emoji: "😰", color: "var(--color-mood-stressed-start)" },
    bored: { label: "Bored / Lazy", emoji: "😑", color: "var(--color-mood-bored-start)" },
    sad: { label: "Sad / Down", emoji: "🥺", color: "var(--color-mood-sad-start)" },
    sarcastic: { label: "Sarcastic / Savage", emoji: "😏", color: "var(--color-mood-sarcastic-start)" },
    romantic: { label: "Romantic / Mushy", emoji: "🥰", color: "var(--color-mood-romantic-start)" },
};
