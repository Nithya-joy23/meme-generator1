"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useMoodStore } from "@/lib/store/useMoodStore";
import { MOOD_DETAILS } from "@/lib/engine/moodDetector";
import MemeCanvas from "@/components/MemeCanvas";
import { Check, RotateCcw, Type } from "lucide-react";

export default function MemePreviewPage() {
    const router = useRouter();
    const { detectedMood, generatedMeme, editedCaption, updateCaption } = useMoodStore();

    if (!detectedMood || !generatedMeme) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="font-heading animate-pulse text-white/50">Waking up the AI... 😴</p>
            </div>
        );
    }

    const moodDetails = MOOD_DETAILS[detectedMood];

    return (
        <div className="min-h-screen flex flex-col p-6 lg:p-12 bg-bg-base">
            <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Left Side: Preview */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-6"
                >
                    <div className="flex items-center justify-between">
                        <h1 className="text-3xl font-heading font-bold italic tracking-tight" style={{ color: moodDetails.color }}>
                            Your Meme is Ready
                        </h1>
                        <div className="px-4 py-1.5 rounded-full bg-surface border border-white/5 text-xs font-heading font-medium tracking-wide uppercase">
                            {moodDetails.emoji} {moodDetails.label}
                        </div>
                    </div>

                    <MemeCanvas
                        imageUrl={generatedMeme.imageUrl || ""}
                        captionTop={editedCaption.top}
                        captionBottom={editedCaption.bottom}
                        onTextChange={updateCaption}
                    />

                    <p className="text-center text-xs text-white/30 font-sans italic">
                        💡 Pro tip: Click the text on the meme to edit it directly!
                    </p>
                </motion.div>

                {/* Right Side: Options & Actions */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-10"
                >
                    <div className="space-y-4">
                        <h2 className="text-xl font-heading font-bold flex items-center gap-2">
                            <Type className="w-5 h-5 text-accent" />
                            Tune Your Vibe
                        </h2>
                        <p className="text-foreground/60 leading-relaxed">
                            We generated this based on your answers. You can tweak the text to make it even more relatable before we turn it into a high-res social card.
                        </p>
                    </div>

                    <div className="flex flex-col gap-4">
                        <button
                            onClick={() => router.push("/card")}
                            className="group flex items-center justify-center gap-3 px-8 py-4 bg-accent text-white rounded-2xl font-heading font-bold text-lg transition-all hover:bg-accent/90 hover:shadow-[0_0_30px_rgba(124,58,237,0.4)]"
                        >
                            <Check className="w-5 h-5" />
                            Use This Meme
                        </button>

                        <button
                            onClick={() => router.push("/quiz")}
                            className="flex items-center justify-center gap-3 px-8 py-4 bg-surface text-white/80 border border-white/5 rounded-2xl font-heading font-semibold transition-all hover:bg-white/5"
                        >
                            <RotateCcw className="w-4 h-4" />
                            Retry Quiz
                        </button>
                    </div>

                    <div className="pt-8 border-t border-white/5">
                        <div className="p-6 rounded-2xl bg-surface/50 border border-accent/20 space-y-3">
                            <h3 className="text-sm font-heading font-bold uppercase tracking-widest text-accent">Next Step</h3>
                            <p className="text-sm text-white/50">
                                You'll pick the card format (Instagram, X, etc.) and a visual theme to match your energy.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
