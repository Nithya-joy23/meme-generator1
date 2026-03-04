"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useMoodStore } from "@/lib/store/useMoodStore";
import { detectMood, MOOD_DETAILS } from "@/lib/engine/moodDetector";
import { Sparkles, Brain, Image as ImageIcon } from "lucide-react";

export default function GeneratingPage() {
    const router = useRouter();
    const { moodScores, setDetectedMood, setMeme } = useMoodStore();
    const [step, setStep] = useState(0); // 0: detecting, 1: revealed, 2: generating

    useEffect(() => {
        const sequence = async () => {
            // 1. Detect Mood
            const mood = detectMood(moodScores);
            setDetectedMood(mood);

            // Delay for "Reading vibes"
            await new Promise(r => setTimeout(r, 2000));
            setStep(1);

            // 2. AI Meme Generation
            try {
                const response = await fetch('http://localhost:3000/api/generate-meme', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ mood, scores: moodScores }),
                });

                const data = await response.json();
                setMeme(data);
            } catch (error) {
                console.error("AI Gen Failed:", error);
                // Fallback
                setMeme({
                    templateId: "fallback",
                    captionTop: "Me pretending everything is fine",
                    captionBottom: "It is not fine."
                });
            }

            setStep(2);
            await new Promise(r => setTimeout(r, 1000));
            router.push("/meme");
        };

        sequence();
    }, [moodScores, setDetectedMood, setMeme, router]);

    const mood = detectMood(moodScores);
    const details = MOOD_DETAILS[mood];

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-bg-base relative overflow-hidden">
            {/* Dynamic Mood Background */}
            <AnimatePresence>
                {step >= 1 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.1 }}
                        className="fixed inset-0 transition-colors duration-1000"
                        style={{ backgroundColor: details.color }}
                    />
                )}
            </AnimatePresence>

            <div className="max-w-md w-full text-center space-y-12 z-10">
                {/* Animated Icon */}
                <div className="relative w-32 h-32 mx-auto">
                    <AnimatePresence mode="wait">
                        {step === 0 && (
                            <motion.div key="scan" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center justify-center w-full h-full bg-surface rounded-full border-2 border-accent border-dashed animate-spin-slow">
                                <Brain className="w-12 h-12 text-accent" />
                            </motion.div>
                        )}
                        {step === 1 && (
                            <motion.div key="reveal" initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} className="flex items-center justify-center w-full h-full text-7xl">
                                {details.emoji}
                            </motion.div>
                        )}
                        {step === 2 && (
                            <motion.div key="cook" initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center justify-center w-full h-full bg-surface rounded-3xl border border-white/10 animate-pulse">
                                <ImageIcon className="w-12 h-12 text-accent" />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Orbital rings for step 0/2 */}
                    {(step === 0 || step === 2) && (
                        <div className="absolute inset-[-20%] border border-accent/20 rounded-full animate-ping" />
                    )}
                </div>

                <div className="space-y-4">
                    <AnimatePresence mode="wait">
                        {step === 0 && (
                            <motion.div key="t1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                                <p className="text-sm font-heading tracking-widest uppercase text-accent">Reading your vibes...</p>
                                <h2 className="text-2xl font-bold mt-2">Connecting to the collective brain Cell</h2>
                            </motion.div>
                        )}
                        {step === 1 && (
                            <motion.div key="t2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                                <p className="text-sm font-heading tracking-widest uppercase text-white/40">Vibe Check Pathological</p>
                                <h2 className="text-4xl font-heading font-bold mt-2 italic" style={{ color: details.color }}>
                                    Mood: {details.label}
                                </h2>
                            </motion.div>
                        )}
                        {step === 2 && (
                            <motion.div key="t3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                                <p className="text-sm font-heading tracking-widest uppercase text-accent flex items-center justify-center gap-2">
                                    <Sparkles className="w-4 h-4" /> AI Magic in progress
                                </p>
                                <h2 className="text-2xl font-bold mt-2">Cooking up the perfect meme...</h2>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Progress Dots */}
                <div className="flex justify-center gap-3">
                    {[0, 1, 2].map((i) => (
                        <div key={i} className={`w-2 h-2 rounded-full transition-all duration-500 ${step === i ? 'w-8 bg-accent' : 'bg-surface'}`} />
                    ))}
                </div>
            </div>
        </div>
    );
}
