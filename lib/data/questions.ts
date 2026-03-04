import { Question } from "../types/mood";

export const QUESTIONS: Question[] = [
    {
        id: "q1",
        text: "Your alarm goes off at 7:00 AM on a Monday. Your first thought is...",
        options: [
            { key: "A", label: "Let's get this bread! 🍞", moodDeltas: { happy: 2, stressed: 1 } },
            { key: "B", label: "5 more hours please... 😴", moodDeltas: { bored: 2, sad: 1 } },
            { key: "C", label: "Why do I even exist? 💀", moodDeltas: { sarcastic: 2, sad: 1 } },
            { key: "D", label: "Already 3 espresso shots in! ☕", moodDeltas: { happy: 3, stressed: 1 } }
        ]
    },
    {
        id: "q2",
        text: "You see a wholesome video of a capybara. You...",
        options: [
            { key: "A", label: "Immediate screenshot/save. 🤏", moodDeltas: { romantic: 2, happy: 1 } },
            { key: "B", label: "I am literally that capybara. 🤝", moodDeltas: { bored: 2, sarcastic: 1 } },
            { key: "C", label: "Wholesome, but I'm busy. 💼", moodDeltas: { stressed: 2 } },
            { key: "D", label: "Nature is healing. ✨", moodDeltas: { happy: 2, romantic: 2 } }
        ]
    },
    {
        id: "q3",
        text: "Someone sends you a 'we need to talk' text. You response is...",
        options: [
            { key: "A", label: "Heart rate: 200bpm 📈", moodDeltas: { stressed: 3 } },
            { key: "B", label: "Blocked and deleted. 💅", moodDeltas: { sarcastic: 3 } },
            { key: "C", label: "Is it about the money? 💸", moodDeltas: { bored: 1, sarcastic: 1 } },
            { key: "D", label: "*Anxiety intensifies*", moodDeltas: { stressed: 2, sad: 2 } }
        ]
    },
    {
        id: "q4",
        text: "Your Friday night plans got cancelled. You feel...",
        options: [
            { key: "A", label: "Thank god, my bed was calling. 🛌", moodDeltas: { bored: 3 } },
            { key: "B", label: "Villain arc starts now. 😈", moodDeltas: { sarcastic: 2, stressed: 1 } },
            { key: "C", label: "Guess I'll rot on TikTok. 📱", moodDeltas: { bored: 2, sad: 1 } },
            { key: "D", label: "Good, more time for my hobby but actually I'll just sleep. 😴", moodDeltas: { bored: 2, happy: 1 } }
        ]
    },
    {
        id: "q5",
        text: "Which aesthetic speaks to your soul right now?",
        options: [
            { key: "A", label: "Neon Cyberpunk ⚡", moodDeltas: { happy: 1, stressed: 2 } },
            { key: "B", label: "Cottagecore Sunset 🌻", moodDeltas: { romantic: 3, happy: 1 } },
            { key: "C", label: "Brutalist Gray ☁️", moodDeltas: { bored: 2, sarcastic: 1 } },
            { key: "D", label: "Chaos Core 🌪️", moodDeltas: { sarcastic: 3, stressed: 1 } }
        ]
    }
];
