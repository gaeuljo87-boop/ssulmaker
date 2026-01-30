import React from 'react';
import { useEditor } from '../context/EditorContext';
import { Clock, Volume2 } from 'lucide-react';

const SettingsView = () => {
    const { globalSettings, setGlobalSettings } = useEditor();

    const handleChange = (key, value) => {
        setGlobalSettings(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="settings-container full-center">
            <div className="settings-card">
                <h2>Global Settings</h2>

                <div className="setting-item">
                    <div className="label">
                        <Clock size={20} /> Default Slide Duration
                    </div>
                    <div className="control">
                        <input
                            type="number"
                            min="1"
                            max="60"
                            value={globalSettings.defaultDuration}
                            onChange={(e) => handleChange('defaultDuration', Number(e.target.value))}
                        />
                        <span>seconds</span>
                    </div>
                </div>

                <div className="setting-item">
                    <div className="label">
                        <Volume2 size={20} /> BGM Volume
                    </div>
                    <div className="control">
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.1"
                            value={globalSettings.bgmVolume}
                            onChange={(e) => handleChange('bgmVolume', Number(e.target.value))}
                        />
                        <span>{Math.round(globalSettings.bgmVolume * 100)}%</span>
                    </div>
                </div>

            </div>

            <style jsx>{`
        .full-center {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          padding: 40px;
        }
        .settings-card {
          width: 100%;
          max-width: 500px;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 24px;
          padding: 32px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        h2 {
           color: var(--text-primary);
           margin-bottom: 8px;
        }
        .setting-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          background: var(--bg-tertiary);
          border-radius: 12px;
        }
        .label {
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 500;
        }
        .control {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        input[type="number"] {
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          padding: 8px;
          border-radius: 8px;
          width: 60px;
          text-align: center;
        }
        input[type="range"] {
          accent-color: var(--accent-primary);
        }
      `}</style>
        </div>
    );
};

export default SettingsView;
