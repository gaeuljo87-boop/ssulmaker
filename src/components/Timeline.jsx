import React from 'react';
import { useEditor } from '../context/EditorContext';
import { Trash, Clock, MessageSquare, Clapperboard } from 'lucide-react';
import classNames from 'classnames';

const Timeline = () => {
    const { slides, selectedSlideId, setSelectedSlideId, updateSlide, deleteSlide } = useEditor();

    const toggleLayout = (slide) => {
        const newLayout = slide.layout === 'messenger' ? 'cinema' : 'messenger';
        updateSlide(slide.id, { layout: newLayout });
    };

    return (
        <div className="timeline-container">
            <div className="timeline-track">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={classNames('slide-card', { active: slide.id === selectedSlideId })}
                        onClick={() => setSelectedSlideId(slide.id)}
                    >
                        <div className="slide-header">
                            <span className="slide-index">#{index + 1}</span>
                            <div className="header-actions">
                                <button
                                    className="icon-btn"
                                    onClick={(e) => { e.stopPropagation(); toggleLayout(slide); }}
                                    title="Toggle Layout"
                                >
                                    {slide.layout === 'messenger' ? <MessageSquare size={14} /> : <Clapperboard size={14} />}
                                </button>
                                <button
                                    className="icon-btn delete"
                                    onClick={(e) => { e.stopPropagation(); deleteSlide(slide.id); }}
                                >
                                    <Trash size={14} />
                                </button>
                            </div>
                        </div>

                        <textarea
                            className="slide-input"
                            value={slide.text}
                            onChange={(e) => updateSlide(slide.id, { text: e.target.value })}
                            placeholder="Text..."
                        />

                        <div className="slide-footer">
                            <div className="duration-control">
                                <Clock size={12} />
                                <input
                                    type="number"
                                    value={slide.duration}
                                    onChange={(e) => updateSlide(slide.id, { duration: Number(e.target.value) })}
                                    className="duration-input"
                                    min={1}
                                />
                                <span>s</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <style jsx>{`
        .timeline-container {
          width: 100%;
          height: 100%;
          padding: 20px;
          overflow-x: auto;
          white-space: nowrap;
        }
        .timeline-track {
          display: inline-flex;
          gap: 16px;
          height: 100%;
        }
        .slide-card {
          width: 220px;
          height: 100%;
          background: var(--bg-tertiary);
          border: 2px solid transparent;
          border-radius: 12px;
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          cursor: pointer;
          transition: border-color 0.2s;
        }
        .slide-card.active {
          border-color: var(--accent-primary);
          background: var(--bg-secondary);
        }
        .slide-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: var(--text-muted);
          font-size: 0.8rem;
        }
        .header-actions {
          display: flex;
          gap: 6px;
        }
        .slide-input {
          flex: 1;
          color: var(--text-primary);
          font-size: 0.9rem;
          line-height: 1.4;
          resize: none;
        }
        .slide-footer {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-secondary);
          font-size: 0.8rem;
        }
        .duration-control {
          display: flex;
          align-items: center;
          gap: 4px;
          background: rgba(0,0,0,0.2);
          padding: 4px 8px;
          border-radius: 4px;
        }
        .duration-input {
            width: 30px;
            text-align: center;
        }
        .icon-btn {
            color: var(--text-muted);
            padding: 4px;
            border-radius: 4px;
        }
        .icon-btn:hover {
            background: rgba(255,255,255,0.1);
            color: var(--text-primary);
        }
        .icon-btn.delete:hover {
            background: rgba(239, 68, 68, 0.1);
            color: #ef4444;
        }
      `}</style>
        </div>
    );
};

export default Timeline;
