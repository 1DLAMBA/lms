import React, { useState } from 'react';

const VideoPlayer = ({ url, title }) => {
    const [hasError, setHasError] = useState(false);

    // Helper function to extract YouTube video ID
    const getYouTubeId = (url) => {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    };

    // Check if URL is YouTube
    const youtubeId = getYouTubeId(url);
    const isYouTube = !!youtubeId;

    // Check if URL is a direct video file
    const isDirectVideo = url.match(/\.(mp4|webm|ogg)$/i);

    return (
        <div className="glass-panel" style={{ overflow: 'hidden', padding: 0 }}>
            <div style={{ position: 'relative', paddingTop: '56.25%' /* 16:9 Aspect Ratio */, background: 'black' }}>
                {!hasError ? (
                    <>
                        {isYouTube ? (
                            // YouTube iframe embed
                            <iframe
                                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                                src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
                                title={title}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                onError={() => setHasError(true)}
                            />
                        ) : isDirectVideo ? (
                            // HTML5 video for direct files
                            <video
                                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                                controls
                                onError={() => setHasError(true)}
                            >
                                <source src={url} type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        ) : (
                            // Fallback for other URLs
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexDirection: 'column',
                                color: 'white',
                                background: 'var(--surface)',
                                padding: '2rem',
                                textAlign: 'center'
                            }}>
                                <p style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>⚠️ Unsupported Video Format</p>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                    This video format is not supported. Please use YouTube links or direct MP4/WebM files.
                                </p>
                                <a
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ color: 'var(--primary)', marginTop: '1rem' }}
                                >
                                    Open in new tab
                                </a>
                            </div>
                        )}
                    </>
                ) : (
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'column',
                        color: 'white',
                        background: 'var(--surface)',
                        padding: '2rem',
                        textAlign: 'center'
                    }}>
                        <p style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>⚠️ Video Unavailable</p>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                            The video could not be loaded. It might have been deleted or the link is broken.
                        </p>
                    </div>
                )}
            </div>
            <div style={{ padding: '1.5rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', margin: 0 }}>{title}</h2>
            </div>
        </div>
    );
};

export default VideoPlayer;
