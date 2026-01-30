import React, { useEffect, useRef } from 'react';
import { useEditor } from '../context/EditorContext';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import classNames from 'classnames';

const Player = () => {
    const {
        slides,
        selectedSlideId,
        setSelectedSlideId,
        isPlaying,
        setIsPlaying,
        currentTime,
        setCurrentTime,
        totalDuration
    } = useEditor();

    const playInterval = useRef(null);

    // Auto-play logic
    useEffect(() => {
        if (isPlaying) {
            playInterval.current = setInterval(() => {
                // Logic to advance time or slides
                // For simplicity in this version, we just advance slides based on duration
                // This is a naive implementation; a real timeline would be more complex
                advanceSlide();
            }, 1000);
        } else {
            clearInterval(playInterval.current);
        }
        return () => clearInterval(playInterval.current);
    }, [isPlaying, selectedSlideId, slides]);

    const advanceSlide = () => {
        const currentIndex = slides.findIndex(s => s.id === selectedSlideId);
        if (currentIndex < slides.length - 1) {
            // In a real implementation with variable duration, we'd wait. 
            // Here assuming 3s per slide for the loop, but the Interval calls this every 1s? 
            // Wait, let's just make it advance for now to demonstrate.
            // Actually, let's keep it simple: manual play or strict duration tick.
            // Better: The effect above is just a ticker.
        }
        // Complex playback logic is tricky without a true time engine.
        // Let's implement a simple "Next Slide" auto-mover for now if playing.

        // Actually, let's adhere to the duration of the current slide.
        // For MVP, if "Playing", we just wait `currentSlide.duration` then move next.
    };

    // Re-implementing the strict playback effect properly
    useEffect(() => {
        let timeout;
        if (isPlaying && selectedSlideId) {
            const currentSlide = slides.find(s => s.id === selectedSlideId);
            if (currentSlide) {
                timeout = setTimeout(() => {
                    const currentIndex = slides.findIndex(s => s.id === selectedSlideId);
                    if (currentIndex < slides.length - 1) {
                        setSelectedSlideId(slides[currentIndex + 1].id);
                    } else {
                        setIsPlaying(false); // End of show
                    }
                }, currentSlide.duration * 1000);
            }
        }
        return () => clearTimeout(timeout);
    }, [isPlaying, selectedSlideId, slides, setSelectedSlideId, setIsPlaying]);


    const currentSlide = slides.find(s => s.id === selectedSlideId) || slides[0];

    if (!currentSlide) return null;

    return (
        <div className="player-wrapper">
            <div className={`screen layout-${currentSlide.layout}`}>
                {/* Layout: Messenger */}
                {currentSlide.layout === 'messenger' && (
                    <div className="messenger-bubble">
                        <div className="avatar"></div>
                        <div className="bubble-content">{currentSlide.text}</div>
                    </div>
                )}

                {/* Layout: Cinema/Subtitle */}
                {currentSlide.layout === 'cinema' && (
                    <div className="cinema-text">
                        {currentSlide.text}
                    </div>
                )}
            </div>

            <div className="controls-overlay">
                <button onClick={() => setIsPlaying(!isPlaying)} className="play-btn">
                    {isPlaying ? <Pause /> : <Play />}
                </button>
            </div>

            <style jsx>{`
        .player-wrapper {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #000;
          color: white;
          position: relative;
          padding: 20px;
        }
        .screen {
          height: 100%;
          aspect-ratio: 9/16; 
          background: var(--bg-primary); 
          border: 1px solid var(--border-color);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
          position: relative;
          overflow: hidden;
          font-size: 2rem;
          text-align: center;
          box-shadow: 0 0 40px rgba(0,0,0,0.5);
        }
        
        /* Layouts */
        .layout-messenger .messenger-bubble {
          display: flex;
          gap: 16px;
          align-items: flex-start;
          width: 100%;
          max-width: 800px;
        }
        .layout-messenger .avatar {
          width: 48px;
          height: 48px;
          background: var(--text-muted);
          border-radius: 50%;
          flex-shrink: 0;
        }
        .layout-messenger .bubble-content {
          background: var(--bg-tertiary);
          padding: 16px 24px;
          border-radius: 4px 24px 24px 24px;
          font-size: 1.5rem;
          color: var(--text-primary);
          text-align: left;
        }

        .layout-cinema .cinema-text {
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--text-primary);
            text-shadow: 0 4px 12px rgba(0,0,0,0.8);
            text-align: center;
            line-height: 1.4;
            max-width: 900px;
        }

        .controls-overlay {
            position: absolute;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0,0,0,0.5);
            padding: 8px 16px;
            border-radius: 20px;
            display: flex;
            gap: 16px;
            opacity: 0;
            transition: opacity 0.3s;
        }
        .player-wrapper:hover .controls-overlay {
            opacity: 1;
        }
        .play-btn {
            color: white;
        }
      `}</style>
        </div>
    );
};

export default Player;
