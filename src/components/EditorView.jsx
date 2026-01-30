import React, { useRef } from 'react';
import { useEditor } from '../context/EditorContext';
import { useCanvasRecorder } from '../hooks/useCanvasRecorder';
import ScriptInput from './ScriptInput';
import Player from './Player';
import Timeline from './Timeline';
import { Download, Loader2 } from 'lucide-react';

const EditorView = () => {
    const { slides } = useEditor();
    const canvasRef = useRef(null);
    const { isExporting, progress, exportVideo } = useCanvasRecorder(canvasRef, slides);

    if (slides.length === 0) {
        return (
            <div className="editor-container full-center">
                <ScriptInput />
            </div>
        );
    }

    return (
        <div className="editor-container split-view">
            <div className="toolbar">
                <div className="spacer"></div>
                <button
                    className="export-btn"
                    onClick={exportVideo}
                    disabled={isExporting}
                >
                    {isExporting ? <Loader2 className="spin" size={16} /> : <Download size={18} />}
                    {isExporting ? `Exporting ${Math.round(progress * 100)}%` : 'Export Video'}
                </button>
            </div>

            <div className="top-pane">
                <Player />
            </div>
            <div className="bottom-pane">
                <Timeline />
            </div>

            {/* Hidden Canvas for Rendering - Vertical 9:16 */}
            <canvas
                ref={canvasRef}
                width={1080}
                height={1920}
                style={{ display: 'none' }}
            />
            {/* Note: 'display: none' canvas might not update stream in some browsers. 
          If issues arise, use visibility: hidden or position absolute off-screen.
          Actually, captureStream needs the canvas to be painted. display:none is usually fine for API but 
          rendering context works. Let's try. If not, we move it off-screen.
       */}

            <style jsx>{`
        .editor-container {
          width: 100%;
          height: 100%;
          position: relative;
        }
        .full-center {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
        }
        .split-view {
          display: flex;
          flex-direction: column;
        }
        .toolbar {
           height: 50px;
           background: var(--bg-secondary);
           border-bottom: 1px solid var(--border-color);
           display: flex;
           align-items: center;
           padding: 0 20px;
           justify-content: flex-end;
        }
        .export-btn {
            background: var(--bg-tertiary);
            color: var(--text-primary);
            padding: 8px 16px;
            border-radius: 8px;
            font-size: 0.9rem;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.2s;
        }
        .export-btn:hover:not(:disabled) {
            background: var(--accent-primary);
            color: white;
        }
        .export-btn:disabled {
            opacity: 0.7;
            cursor: wait;
        }
        .spin {
            animation: spin 1s linear infinite;
        }
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        
        .top-pane {
          flex: 3; /* 60% height */
          background: #000;
          display: flex;
          align-items: center;
          justify-content: center;
          border-bottom: 1px solid var(--border-color);
          position: relative;
        }
        .bottom-pane {
          flex: 2; /* 40% height */
          background: var(--bg-secondary);
          overflow: hidden;
        }
      `}</style>
        </div>
    );
};

export default EditorView;
