import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { MoodCategory, MoodScore } from '../types/mood';

interface MemeResult {
    templateId: string;
    captionTop: string;
    captionBottom: string;
    imageUrl?: string;
}

interface MoodState {
    answers: Record<string, string>; // questionId -> optionKey
    detectedMood: MoodCategory | null;
    moodScores: MoodScore;
    generatedMeme: MemeResult | null;
    editedCaption: { top: string; bottom: string };
    selectedFormat: string;
    selectedTheme: string;

    // Actions
    setAnswer: (questionId: string, optionKey: string, deltas: Partial<MoodScore>) => void;
    setDetectedMood: (mood: MoodCategory) => void;
    setMeme: (meme: MemeResult) => void;
    updateCaption: (top: string, bottom: string) => void;
    setFormat: (format: string) => void;
    setTheme: (theme: string) => void;
    reset: () => void;
}

const INITIAL_SCORES: MoodScore = {
    happy: 0,
    stressed: 0,
    bored: 0,
    sad: 0,
    sarcastic: 0,
    romantic: 0,
};

export const useMoodStore = create<MoodState>()(
    persist(
        (set) => ({
            answers: {},
            detectedMood: null,
            moodScores: INITIAL_SCORES,
            generatedMeme: null,
            editedCaption: { top: '', bottom: '' },
            selectedFormat: 'square',
            selectedTheme: 'classic-dark',

            setAnswer: (questionId, optionKey, deltas) => set((state) => {
                const newScores = { ...state.moodScores };
                Object.entries(deltas).forEach(([mood, value]) => {
                    if (mood in newScores) {
                        newScores[mood as keyof MoodScore] += value;
                    }
                });
                return {
                    answers: { ...state.answers, [questionId]: optionKey },
                    moodScores: newScores,
                };
            }),

            setDetectedMood: (mood) => set({ detectedMood: mood }),

            setMeme: (meme) => set({
                generatedMeme: meme,
                editedCaption: { top: meme.captionTop, bottom: meme.captionBottom }
            }),

            updateCaption: (top, bottom) => set({ editedCaption: { top, bottom } }),

            setFormat: (format) => set({ selectedFormat: format }),

            setTheme: (theme) => set({ selectedTheme: theme }),

            reset: () => set({
                answers: {},
                detectedMood: null,
                moodScores: INITIAL_SCORES,
                generatedMeme: null,
                editedCaption: { top: '', bottom: '' },
                selectedFormat: 'square',
                selectedTheme: 'classic-dark',
            }),
        }),
        {
            name: 'mood-meme-storage',
            storage: createJSONStorage(() => sessionStorage),
        }
    )
);
