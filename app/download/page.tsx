"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useMoodStore } from "@/lib/store/useMoodStore";
import { CARD_FORMATS, CARD_THEMES } from "@/lib/data/cardConfig";
import { MOOD_DETAILS } from "@/lib/engine/moodDetector";
import * as fabric from "fabric";
import { saveAs } from "file-saver";
import { Download, Share2, RotateCcw, PartyPopper, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";

export default function DownloadPage() {
    const router = useRouter();
    const {
        detectedMood,
        generatedMeme,
        editedCaption,
        selectedFormat,
        selectedTheme
    } = useMoodStore();

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isRendering, setIsRendering] = useState(true);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    useEffect(() => {
        if (!detectedMood || !generatedMeme || !canvasRef.current) return;

        const renderCard = async () => {
            setIsRendering(true);
            try {
                const format = CARD_FORMATS.find(f => f.id === selectedFormat)!;
                const theme = CARD_THEMES.find(t => t.id === selectedTheme)!;
                const mood = MOOD_DETAILS[detectedMood];

                // Initialize static canvas
                const canvas = new fabric.StaticCanvas(canvasRef.current!, {
                    width: format.width,
                    height: format.height,
                });

                // 1. Background
                const bg = new fabric.Rect({
                    left: 0,
                    top: 0,
                    width: format.width,
                    height: format.height,
                    fill: theme.id === 'minimal-light' ? '#ffffff' : '#0A0A0F',
                });
                canvas.add(bg);

                // 2. Load Meme Image
                const mockImgUrl = "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?q=80&w=1000";
                const img = await fabric.FabricImage.fromURL(mockImgUrl, { crossOrigin: 'anonymous' });

                const memeWidth = format.width * 0.85;
                const scale = memeWidth / img.width!;
                img.set({
                    scaleX: scale,
                    scaleY: scale,
                    left: format.width / 2,
                    top: format.height / 2,
                    originX: 'center',
                    originY: 'center',
                });

                // Add Frame
                const frame = new fabric.Rect({
                    left: format.width / 2,
                    top: format.height / 2,
                    width: (img.width! * scale) + 20,
                    height: (img.height! * scale) + 20,
                    fill: 'transparent',
                    stroke: theme.id === 'minimal-light' ? '#000000' : '#ffffff22',
                    strokeWidth: 4,
                    originX: 'center',
                    originY: 'center',
                    rx: 12, ry: 12
                });
                canvas.add(frame);
                canvas.add(img);

                // 3. Captions
                const textStyle = {
                    left: format.width / 2,
                    originX: 'center' as const,
                    fontFamily: 'Impact',
                    fontSize: format.width / 15,
                    fill: 'white',
                    stroke: 'black',
                    strokeWidth: format.width / 400,
                    textAlign: 'center' as const,
                    width: memeWidth - 40,
                };

                const topT = new fabric.FabricText(editedCaption.top.toUpperCase(), {
                    ...textStyle,
                    top: (format.height / 2) - (img.height! * scale / 2) + 40,
                    originY: 'top'
                });

                const bottomT = new fabric.FabricText(editedCaption.bottom.toUpperCase(), {
                    ...textStyle,
                    top: (format.height / 2) + (img.height! * scale / 2) - 40,
                    originY: 'bottom'
                });

                canvas.add(topT);
                canvas.add(bottomT);

                // 4. Logo
                const logo = new fabric.FabricText("MOODMEME AI", {
                    left: format.width / 2,
                    top: format.height - 60,
                    originX: 'center',
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: 24,
                    fontWeight: 'bold',
                    fill: theme.id === 'minimal-light' ? '#000000' : '#7C3AED',
                    opacity: 0.8
                });
                canvas.add(logo);

                canvas.renderAll();
                setPreviewUrl(canvas.toDataURL({ format: 'png', quality: 1, multiplier: 1 }));
                setIsRendering(false);
            } catch (err) {
                console.error("Render failed:", err);
                setIsRendering(false);
            }
        };

        renderCard();
    }, [detectedMood, generatedMeme, selectedFormat, selectedTheme, editedCaption]);

    const handleDownload = () => {
        if (!previewUrl) return;
        const formatLabel = CARD_FORMATS.find(f => f.id === selectedFormat)?.label.toLowerCase().split(' ').join('-');
        saveAs(previewUrl, `moodmeme-${detectedMood}-${formatLabel}.png`);
        toast.success("Card downloaded! 🔥", { style: { borderRadius: '16px' } });
    };

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.origin);
        toast("Link copied to clipboard!", { icon: '🔗' });
    };

    if (!detectedMood) return null;

    return (
        <div className="min-h-screen bg-bg-base p-6 lg:p-12 flex flex-col items-center justify-center">
            <div className="max-w-xl w-full space-y-10 text-center">

                <header className="space-y-4">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-16 h-16 bg-accent rounded-full mx-auto flex items-center justify-center">
                        <CheckCircle2 className="w-8 h-8 text-white" />
                    </motion.div>
                    <h1 className="text-4xl font-heading font-bold">Your Card is Live</h1>
                    <p className="text-white/50">Your vibe has never looked this crisp.</p>
                </header>

                <canvas ref={canvasRef} className="hidden" />

                <div className="relative group cursor-pointer" onClick={handleDownload}>
                    <AnimatePresence mode="wait">
                        {isRendering ? (
                            <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="aspect-square w-full glass-card rounded-3xl flex flex-col items-center justify-center space-y-4 min-h-[400px]">
                                <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
                                <p className="font-heading text-xs tracking-widest text-accent uppercase">Rendering High-Res...</p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="preview"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="relative"
                            >
                                <img src={previewUrl!} alt="Final Card" className="w-full h-auto rounded-3xl shadow-2xl border border-white/5" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl flex items-center justify-center">
                                    <div className="bg-white text-black px-6 py-3 rounded-full font-heading font-bold flex items-center gap-2">
                                        <Download className="w-5 h-5" /> Download PNG
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                        onClick={handleDownload}
                        disabled={isRendering}
                        className="flex items-center justify-center gap-3 px-8 py-5 bg-accent text-white rounded-2xl font-heading font-bold text-lg hover:shadow-[0_20px_40px_rgba(124,58,237,0.3)] transition-all disabled:opacity-50"
                    >
                        <Download className="w-5 h-5" /> Download
                    </button>
                    <button
                        onClick={handleShare}
                        className="flex items-center justify-center gap-3 px-8 py-5 bg-surface text-white/80 border border-white/5 rounded-2xl font-heading font-bold"
                    >
                        <Share2 className="w-5 h-5" /> Share
                    </button>
                </div>

                <button
                    onClick={() => {
                        useMoodStore.getState().reset();
                        router.push("/");
                    }}
                    className="flex items-center justify-center gap-2 mx-auto text-white/40 hover:text-white transition-colors py-4"
                >
                    <RotateCcw className="w-4 h-4" />
                    <span className="text-sm font-medium">Try Again</span>
                </button>
            </div>
        </div>
    );
}
