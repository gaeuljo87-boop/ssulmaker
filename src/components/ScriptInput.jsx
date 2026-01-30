import React, { useState } from 'react';
import { useEditor } from '../context/EditorContext';
import { ArrowRight, FileText } from 'lucide-react';

const ScriptInput = () => {
    const { setSlidesFromScript } = useEditor();
    const [text, setText] = useState('');

    const handleGenerate = () => {
        if (!text.trim()) return;
        setSlidesFromScript(text);
    };

    return (
        <div className="script-input-card">
            <div className="card-header">
                <FileText size={24} className="icon" />
                <h2>Create New Ssul-toon</h2>
            </div>
            <p className="description">Paste your story below. We will automatically split it into slides text.</p>

            <textarea
                className="script-area"
                placeholder="Paste your story here... (e.g. Someone posted on the community board...)"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <div className="actions">
                <button className="primary-btn" onClick={handleGenerate} disabled={!text.trim()}>
                    Generate Slides <ArrowRight size={18} />
                </button>
            </div>

            <style jsx>{`
        .script-input-card {
          width: 100%;
          max-width: 600px;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 24px;
          padding: 32px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .card-header {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--accent-primary);
        }
        .card-header h2 {
          color: var(--text-primary);
          font-size: 1.5rem;
          font-weight: 600;
        }
        .description {
          color: var(--text-secondary);
          line-height: 1.5;
        }
        .script-area {
          width: 100%;
          height: 300px;
          background: var(--bg-tertiary);
          border-radius: 12px;
          padding: 16px;
          font-size: 1rem;
          resize: none;
          color: var(--text-primary);
          line-height: 1.6;
        }
        .script-area:focus {
          outline: 2px solid var(--accent-primary);
        }
        .actions {
          display: flex;
          justify-content: flex-end;
        }
        .primary-btn {
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          color: white;
          padding: 12px 24px;
          border-radius: 12px;
          font-weight: 600;
          font-size: 1rem;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .primary-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px var(--accent-glow);
        }
        .primary-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
        </div>
    );
};

export default ScriptInput;
