import React, { useState } from 'react';
import { Upload, Music, Trash, Play, Pause } from 'lucide-react';

const AssetManager = () => {
    const [assets, setAssets] = useState([]);
    const [previewId, setPreviewId] = useState(null);
    const audioRef = React.useRef(new Audio());

    const handleFileUpload = (e) => {
        const files = Array.from(e.target.files);
        const newAssets = files.map(file => ({
            id: Date.now() + Math.random(),
            name: file.name,
            type: file.type.startsWith('audio/') ? 'audio' : 'other',
            url: URL.createObjectURL(file), // Helper for local preview
            file // Keep file ref if needed for actual upload later
        }));
        setAssets(prev => [...prev, ...newAssets]);
    };

    const togglePreview = (asset) => {
        if (previewId === asset.id) {
            audioRef.current.pause();
            setPreviewId(null);
        } else {
            audioRef.current.src = asset.url;
            audioRef.current.play();
            setPreviewId(asset.id);
        }
    };

    const deleteAsset = (id) => {
        if (previewId === id) {
            audioRef.current.pause();
            setPreviewId(null);
        }
        setAssets(prev => prev.filter(a => a.id !== id));
    };

    return (
        <div className="asset-manager-container">
            <div className="header">
                <h2>Asset Library</h2>
                <label className="upload-btn">
                    <Upload size={18} /> Upload Audio
                    <input type="file" multiple accept="audio/*" onChange={handleFileUpload} hidden />
                </label>
            </div>

            <div className="assets-grid">
                {assets.length === 0 && (
                    <div className="empty-state">
                        <Music size={48} className="empty-icon" />
                        <p>No audio files uploaded yet.</p>
                    </div>
                )}

                {assets.map(asset => (
                    <div key={asset.id} className="asset-card">
                        <div className="icon-wrapper">
                            <Music size={24} />
                        </div>
                        <div className="info">
                            <div className="name">{asset.name}</div>
                            <div className="type">{asset.type}</div>
                        </div>
                        <div className="actions">
                            <button
                                className="action-btn"
                                onClick={() => togglePreview(asset)}
                            >
                                {previewId === asset.id ? <Pause size={18} /> : <Play size={18} />}
                            </button>
                            <button
                                className="action-btn delete"
                                onClick={() => deleteAsset(asset.id)}
                            >
                                <Trash size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <style jsx>{`
        .asset-manager-container {
          padding: 40px;
          height: 100%;
          overflow-y: auto;
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
        }
        .header h2 {
          font-size: 1.5rem;
          color: var(--text-primary);
        }
        .upload-btn {
          background: var(--accent-primary);
          color: white;
          padding: 10px 20px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          font-weight: 500;
        }
        .upload-btn:hover {
          opacity: 0.9;
        }
        .assets-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }
        .empty-state {
          grid-column: 1 / -1;
          text-align: center;
          padding: 60px;
          color: var(--text-muted);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          background: var(--bg-secondary);
          border-radius: 12px;
          border: 2px dashed var(--border-color);
        }
        .asset-card {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .icon-wrapper {
          width: 40px;
          height: 40px;
          background: var(--bg-tertiary);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-secondary);
        }
        .info {
          flex: 1;
          min-width: 0;
        }
        .name {
          font-size: 0.9rem;
          font-weight: 500;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .type {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .actions {
          display: flex;
          gap: 8px;
        }
        .action-btn {
          width: 32px;
          height: 32px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          background: var(--bg-tertiary);
        }
        .action-btn:hover {
          background: var(--border-color);
          color: var(--text-primary);
        }
        .action-btn.delete:hover {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
        }
      `}</style>
        </div>
    );
};

export default AssetManager;
