import { useState, useRef } from 'react';
import { drawSlide } from '../lib/canvasDraw';

export const useCanvasRecorder = (canvasRef, slides) => {
    const [isExporting, setIsExporting] = useState(false);
    const [progress, setProgress] = useState(0); // 0 to 1
    const mediaRecorderRef = useRef(null);
    const chunksRef = useRef([]);

    const exportVideo = async () => {
        if (!canvasRef.current || slides.length === 0) return;

        setIsExporting(true);
        setProgress(0);
        chunksRef.current = [];

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        // 1. Setup Stream & Recorder
        const stream = canvas.captureStream(30); // 30 FPS

        // Add audio track if needed (TODO: Mix BGM)
        // For now, video only (or user adds BGM in editor and we need AudioContext magic)
        // Let's implement Video first.

        mediaRecorderRef.current = new MediaRecorder(stream, {
            mimeType: 'video/webm; codecs=vp9',
            videoBitsPerSecond: 2500000 // 2.5 Mbps
        });

        mediaRecorderRef.current.ondataavailable = (e) => {
            if (e.data.size > 0) chunksRef.current.push(e.data);
        };

        mediaRecorderRef.current.onstop = () => {
            const blob = new Blob(chunksRef.current, { type: 'video/webm' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.style.display = 'none';
            a.href = url;
            a.download = `ssul-toon-export-${Date.now()}.webm`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            setIsExporting(false);
        };

        mediaRecorderRef.current.start();

        // 2. Render Loop
        // We need to "play" the slides onto the canvas in real-time
        // because MediaRecorder records real-time.

        let currentSlideIndex = 0;

        // Recursive function to handle timing
        const processNextSlide = () => {
            if (currentSlideIndex >= slides.length) {
                // Finish
                mediaRecorderRef.current.stop();
                stream.getTracks().forEach(track => track.stop());
                return;
            }

            const slide = slides[currentSlideIndex];

            // Draw immediately
            drawSlide(ctx, slide, canvas.width, canvas.height);

            // Update Progress
            setProgress((currentSlideIndex + 1) / slides.length);

            // Wait for duration
            setTimeout(() => {
                currentSlideIndex++;
                processNextSlide();
            }, slide.duration * 1000);
        };

        // Correct Initial Draw
        processNextSlide();

    };

    return { isExporting, progress, exportVideo };
};
