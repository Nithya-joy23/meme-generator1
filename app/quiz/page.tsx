"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useMoodStore } from "@/lib/store/useMoodStore";
import { QUESTIONS } from "@/lib/data/questions";
import { ChevronRight } from "lucide-react";

export default function QuizPage() {
    const router = useRouter();
    const { setAnswer, reset } = useMoodStore();
    const [currentStep, setCurrentStep] = useState(0);
    const [isExiting, setIsExiting] = useState(false);

    const currentQuestion = QUESTIONS[currentStep];
    const progress = ((currentStep + 1) / QUESTIONS.length) * 100;

    useEffect(() => {
        // Reset state when entering quiz
        if (currentStep === 0) {
            reset();
        }
    }, [reset, currentStep]);

    const handleSelect = (optionKey: string, deltas: any) => {
        setAnswer(currentQuestion.id, optionKey, deltas);

        if (currentStep < QUESTIONS.length - 1) {
            setTimeout(() => {
                setCurrentStep(prev => prev + 1);
            }, 400); // Small delay for visual feedback
        } else {
            setIsExiting(true);
            setTimeout(() => {
                router.push("/generating");
            }, 600);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-bg-base relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-accent/5 blur-[150px] rounded-full pointer-events-none" />

            {/* Progress Bar Header */}
            <div className="fixed top-0 left-0 w-full p-8 z-20 flex flex-col items-center">
                <div className="max-w-xl w-full space-y-4">
                    <div className="flex justify-between items-end text-xs font-heading tracking-widest uppercase text-foreground/40">
                        <span>Vibe Check</span>
                        <span>{currentStep + 1} / {QUESTIONS.length}</span>
                    </div>
                    <div className="h-1.5 w-full bg-surface rounded-full overflow-hidden border border-white/5">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            className="h-full bg-gradient-to-r from-accent to-mood-happy-start"
                        />
                    </div>
                </div>
            </div>

            {/* Question Container */}
            <AnimatePresence mode="wait">
                {!isExiting && (
                    <motion.div
                        key={currentQuestion.id}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="max-w-2xl w-full space-y-10 z-10"
                    >
                        <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight text-center leading-tight">
                            {currentQuestion.text}
                        </h2>

                        <div className="grid grid-cols-1 gap-4">
                            {currentQuestion.options.map((option) => (
                                <motion.button
                                    key={option.key}
                                    whileHover={{ scale: 1.02, x: 5 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => handleSelect(option.key, option.moodDeltas)}
                                    className="group relative flex items-center justify-between p-6 rounded-2xl glass-card text-left transition-all hover:bg-white/5 hover:border-accent/40"
                                >
                                    <div className="flex items-center gap-6">
                                        <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-surface border border-white/5 font-heading font-bold text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                                            {option.key}
                                        </span>
                                        <span className="text-lg md:text-xl font-medium text-foreground/80 group-hover:text-white transition-colors">
                                            {option.label}
                                        </span>
                                    </div>
                                    <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all text-accent" />
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Loading State Overlay */}
            <AnimatePresence>
                {isExiting && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="fixed inset-0 z-50 bg-bg-base flex flex-col items-center justify-center space-y-6"
                    >
                        <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin" />
                        <p className="font-heading tracking-widest uppercase text-accent animate-pulse">Calculating Vibe...</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
