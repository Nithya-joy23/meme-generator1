"use client";

import { useEffect, useRef } from "react";
import * as fabric from "fabric";

interface MemeCanvasProps {
    imageUrl: string;
    captionTop: string;
    captionBottom: string;
    onTextChange?: (top: string, bottom: string) => void;
    readOnly?: boolean;
}

export default function MemeCanvas({
    imageUrl,
    captionTop,
    captionBottom,
    onTextChange,
    readOnly = false
}: MemeCanvasProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fabricCanvas = useRef<fabric.Canvas | null>(null);

    useEffect(() => {
        if (!canvasRef.current || !containerRef.current) return;

        // Initialize canvas
        const canvas = new fabric.Canvas(canvasRef.current!, {
            width: containerRef.current.clientWidth,
            height: containerRef.current.clientWidth,
            backgroundColor: "#13131A",
        });
        fabricCanvas.current = canvas;

        const init = async () => {
            try {
                // Load Image
                const img = await fabric.FabricImage.fromURL(imageUrl, { crossOrigin: 'anonymous' });

                // Scale image to fit canvas
                const scale = Math.max(canvas.width! / img.width!, canvas.height! / img.height!);
                img.set({
                    scaleX: scale,
                    scaleY: scale,
                    left: canvas.width! / 2,
                    top: canvas.height! / 2,
                    originX: 'center',
                    originY: 'center',
                    selectable: false,
                });
                canvas.add(img);
                canvas.sendObjectToBack(img);

                // Add Top Text
                const textTop = new fabric.IText(captionTop.toUpperCase(), {
                    left: canvas.width! / 2,
                    top: 40,
                    originX: 'center',
                    fontFamily: 'Impact, Arial Black',
                    fontSize: 40,
                    fill: 'white',
                    stroke: 'black',
                    strokeWidth: 2,
                    textAlign: 'center',
                    width: canvas.width! - 40,
                    selectable: !readOnly,
                });

                // Add Bottom Text
                const textBottom = new fabric.IText(captionBottom.toUpperCase(), {
                    left: canvas.width! / 2,
                    top: canvas.height! - 40,
                    originX: 'center',
                    originY: 'bottom',
                    fontFamily: 'Impact, Arial Black',
                    fontSize: 40,
                    fill: 'white',
                    stroke: 'black',
                    strokeWidth: 2,
                    textAlign: 'center',
                    width: canvas.width! - 40,
                    selectable: !readOnly,
                });

                canvas.add(textTop);
                canvas.add(textBottom);
                canvas.renderAll();

                // Listen for text changes
                textTop.on('changed', () => onTextChange?.(textTop.text || '', textBottom.text || ''));
                textBottom.on('changed', () => onTextChange?.(textTop.text || '', textBottom.text || ''));
            } catch (err) {
                console.error("Failed to load meme image:", err);
            }
        };

        init();

        return () => {
            canvas.dispose();
        };
    }, [imageUrl, readOnly]);

    return (
        <div ref={containerRef} className="w-full aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <canvas ref={canvasRef} />
        </div>
    );
}
