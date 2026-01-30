import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const EditorContext = createContext();

export const useEditor = () => {
    const context = useContext(EditorContext);
    if (!context) {
        throw new Error('useEditor must be used within an EditorProvider');
    }
    return context;
};

export const EditorProvider = ({ children }) => {
    // Slides State
    const [slides, setSlides] = useState([]);
    const [selectedSlideId, setSelectedSlideId] = useState(null);

    // Player State
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [totalDuration, setTotalDuration] = useState(0);

    // Settings
    const [globalSettings, setGlobalSettings] = useState({
        defaultDuration: 3,
        bgmVolume: 0.5,
    });

    // Navigation State
    const [activeTab, setActiveTab] = useState('editor'); // 'editor', 'assets', 'settings'

    // Calculate total duration whenever slides change
    useEffect(() => {
        const total = slides.reduce((acc, slide) => acc + (slide.duration || globalSettings.defaultDuration), 0);
        setTotalDuration(total);
    }, [slides, globalSettings.defaultDuration]);

    // Actions
    const addSlide = (text, options = {}) => {
        const newSlide = {
            id: uuidv4(),
            text,
            duration: globalSettings.defaultDuration,
            layout: 'messenger', // 'messenger', 'cinema', 'subtitle'
            bgColor: 'transparent',
            ...options
        };
        setSlides(prev => [...prev, newSlide]);
        return newSlide;
    };

    const updateSlide = (id, updates) => {
        setSlides(prev => prev.map(slide => slide.id === id ? { ...slide, ...updates } : slide));
    };

    const deleteSlide = (id) => {
        setSlides(prev => prev.filter(slide => slide.id !== id));
        if (selectedSlideId === id) setSelectedSlideId(null);
    };

    const setSlidesFromScript = (scriptText) => {
        // Simple splitting by newlines for now.
        // Can be enhanced to support double newlines as separate slides.
        const lines = scriptText.split('\n').filter(line => line.trim() !== '');
        const newSlides = lines.map(line => ({
            id: uuidv4(),
            text: line.trim(),
            duration: globalSettings.defaultDuration,
            layout: 'messenger',
        }));
        setSlides(newSlides);
        if (newSlides.length > 0) setSelectedSlideId(newSlides[0].id);
    };

    const value = {
        slides,
        selectedSlideId,
        setSelectedSlideId,
        isPlaying,
        setIsPlaying,
        currentTime,
        setCurrentTime,
        totalDuration,
        globalSettings,
        setGlobalSettings,
        addSlide,
        updateSlide,
        deleteSlide,
        setSlidesFromScript,
        activeTab,
        setActiveTab
    };

    return (
        <EditorContext.Provider value={value}>
            {children}
        </EditorContext.Provider>
    );
};
