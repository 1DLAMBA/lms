import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_VIDEOS } from '../data/mockData';

const VideoContext = createContext();

export const useVideos = () => {
    const context = useContext(VideoContext);
    if (!context) {
        throw new Error('useVideos must be used within a VideoProvider');
    }
    return context;
};

export const VideoProvider = ({ children }) => {
    const [videos, setVideos] = useState(() => {
        // Try to load from local storage to simulate persistence during a session
        const savedVideos = localStorage.getItem('smartlearn_videos_v2');
        return savedVideos ? JSON.parse(savedVideos) : INITIAL_VIDEOS;
    });

    useEffect(() => {
        localStorage.setItem('smartlearn_videos_v2', JSON.stringify(videos));
    }, [videos]);

    const addVideo = (newVideo) => {
        const videoWithId = { ...newVideo, id: Date.now().toString() };
        setVideos((prevVideos) => [videoWithId, ...prevVideos]);
    };

    const deleteVideo = (id) => {
        setVideos((prevVideos) => prevVideos.filter((video) => video.id !== id));
    };

    return (
        <VideoContext.Provider value={{ videos, addVideo, deleteVideo }}>
            {children}
        </VideoContext.Provider>
    );
};
