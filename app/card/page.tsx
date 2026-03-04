"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useMoodStore } from "@/lib/store/useMoodStore";
import { CARD_FORMATS, CARD_THEMES } from "@/lib/data/cardConfig";
import { MOOD_DETAILS } from "@/lib/engine/moodDetector";
import { Smartphone, Square, Layout, ArrowRight, Palette } from "lucide-react";

export default function CardBuilderPage() {
    const router = useRouter();
    const { detectedMood, selectedFormat, setFormat, selectedTheme, setTheme } = useMoodStore();

    if (!detectedMood) return null;
    const moodDetails = MOOD_DETAILS[detectedMood];

    const getFormatIcon = (id: string) => {
        switch (id) {
            case 'instagram-story': return <Smartphone className="w-5 h-5" />;
            case 'square': return <Square className="w-5 h-5" />;
            default: return <Layout className="w-5 h-5" />;
        }
    };

    return (
        <div className="min-h-screen flex flex-col p-6 lg:p-12 bg-bg-base">
            <div className="max-w-4xl w-full mx-auto space-y-12">
                <header className="space-y-4 text-center">
                    <h1 className="text-4xl font-heading font-bold tracking-tight">Style Your Card</h1>
                    <p className="text-white/50 max-w-lg mx-auto leading-relaxed">
                        Pick the perfect vibe for your masterpiece. Optimized for every platform.
                    </p>
                </header>

                {/* Format Selector */}
                <section className="space-y-6">
                    <h2 className="text-sm font-heading tracking-widest uppercase text-accent font-bold">1. Select Format</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {CARD_FORMATS.map((format) => (
                            <button
                                key={format.id}
                                onClick={() => setFormat(format.id)}
                                className={`flex flex-col p-6 rounded-2xl border transition-all text-left space-y-4 ${selectedFormat === format.id
                                        ? 'bg-accent/10 border-accent ring-1 ring-accent'
                                        : 'bg-surface border-white/5 hover:border-white/20'
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className={`p-2 rounded-lg ${selectedFormat === format.id ? 'bg-accent text-white' : 'bg-white/5 text-white/40'}`}>
                                        {getFormatIcon(format.id)}
                                    </div>
                                    <span className="text-[10px] font-heading font-bold uppercase tracking-tighter opacity-40">{format.aspect}</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">{format.label}</h3>
                                    <p className="text-xs text-white/40">{format.width} x {format.height}px</p>
                                </div>
                            </button>
                        ))}
                    </div>
                </section>

                {/* Theme Selector */}
                <section className="space-y-6">
                    <div className="flex items-center gap-2">
                        <h2 className="text-sm font-heading tracking-widest uppercase text-mood-romantic-start font-bold">2. Choose Theme</h2>
                        <Palette className="w-4 h-4 text-mood-romantic-start" />
                    </div>
                    <div className="flex flex-wrap gap-4">
                        {CARD_THEMES.map((theme) => (
                            <button
                                key={theme.id}
                                onClick={() => setTheme(theme.id)}
                                className={`px-8 py-4 rounded-full border font-heading font-bold text-sm transition-all ${selectedTheme === theme.id
                                        ? 'bg-white text-black border-white'
                                        : 'bg-surface border-white/5 text-white/50 hover:border-white/20'
                                    }`}
                            >
                                {theme.label}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Preview Summary Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-8 rounded-3xl glass-card border-accent/20 flex flex-col md:flex-row items-center justify-between gap-8"
                >
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-mood-happy-start p-0.5">
                            <div className="w-full h-full bg-surface rounded-[14px] flex items-center justify-center text-2xl">
                                {moodDetails.emoji}
                            </div>
                        </div>
                        <div>
                            <p className="text-xs text-accent font-heading font-bold tracking-widest uppercase">Your Selection</p>
                            <h3 className="text-xl font-bold">{CARD_FORMATS.find(f => f.id === selectedFormat)?.label} Card</h3>
                        </div>
                    </div>

                    <button
                        onClick={() => router.push("/download")}
                        className="w-full md:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-white text-black rounded-full font-heading font-bold text-lg transition-all hover:scale-105 active:scale-95 shadow-[0_20px_40px_rgba(255,255,255,0.1)]"
                    >
                        Create Final Card
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </motion.div>
            </div>
        </div>
    );
}
