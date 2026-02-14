"use client";

import { useScroll, useTransform, MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface ZondaScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export default function ZondaScrollCanvas({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
}: ZondaScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    // Preload images
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const promises: Promise<void>[] = [];

            for (let i = 1; i <= totalFrames; i++) {
                const promise = new Promise<void>((resolve) => {
                    const img = new Image();
                    // Format based on file pattern provided: "ezgif-frame-001.jpg"
                    // Assuming the prompt logic said <<FILENAME PATTERN>> mapping to ezgif-frame-{001}.jpg
                    // The provided file list shows `ezgif-frame-001.jpg` to `ezgif-frame-181.jpg`
                    const frameNumber = i.toString().padStart(3, "0");
                    img.src = `${imageFolderPath}ezgif-frame-${frameNumber}.jpg`;
                    img.onload = () => {
                        loadedImages[i - 1] = img; // Store in correct index
                        resolve();
                    };
                    img.onerror = () => {
                        console.error(`Failed to load frame ${i}`);
                        resolve(); // Resolve anyway to not break the chain
                    };
                });
                promises.push(promise);
            }

            await Promise.all(promises);
            setImages(loadedImages);
            setImagesLoaded(true);
        };

        loadImages();
    }, [totalFrames, imageFolderPath]);

    // Render Loop
    useEffect(() => {
        if (!canvasRef.current || !imagesLoaded || images.length === 0) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const getCurrentFrameIndex = () => {
            return Math.floor(scrollYProgress.get() * (totalFrames - 1));
        }

        // Helper to draw a specific frame
        const drawFrame = (index: number) => {
            // Clamping index
            const safeIndex = Math.max(0, Math.min(index, totalFrames - 1));
            const img = images[safeIndex];

            if (!img || !canvas) return;

            const canvasWidth = canvas.width / (window.devicePixelRatio || 1);
            const canvasHeight = canvas.height / (window.devicePixelRatio || 1);

            // Object-fit: contain logic
            const scale = Math.min(
                canvasWidth / img.width,
                canvasHeight / img.height
            );

            const w = img.width * scale;
            const h = img.height * scale;
            const x = (canvasWidth - w) / 2;
            const y = (canvasHeight - h) / 2;

            ctx.clearRect(0, 0, canvasWidth, canvasHeight);
            ctx.drawImage(img, x, y, w, h);
        };

        // Handle Resize
        const handleResize = () => {
            // Use device pixel ratio for sharpness
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.getBoundingClientRect();

            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            ctx.scale(dpr, dpr);

            // Force initial draw
            drawFrame(getCurrentFrameIndex());
        };

        window.addEventListener("resize", handleResize);
        handleResize(); // Initial size

        const unsubscribe = scrollYProgress.on("change", (latest) => {
            // Map 0-1 to 0-(totalFrames-1)
            const frameIndex = Math.floor(latest * (totalFrames - 1));
            requestAnimationFrame(() => drawFrame(frameIndex));
        });

        return () => {
            unsubscribe();
            window.removeEventListener("resize", handleResize);
        };
    }, [scrollYProgress, totalFrames, imagesLoaded, images]);

    return (
        <canvas
            ref={canvasRef}
            className="w-full h-full object-contain"
        />
    );
}
