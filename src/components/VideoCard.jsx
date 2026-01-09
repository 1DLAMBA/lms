import React from 'react';
import { Play, Clock, ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const VideoCard = ({ video }) => {
    return (
        <div className="glass-panel" style={{
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            transition: 'transform 0.2s',
        }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
            <Link to={`/watch/${video.id}`} style={{ display: 'block', position: 'relative', aspectRatio: '16/9', overflow: 'hidden' }}>
                <img
                    src={video.thumbnail}
                    alt={video.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(0,0,0,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0, // Hidden by default
                    transition: 'opacity 0.2s'
                }}
                    className="play-overlay"
                    onMouseOver={(e) => e.currentTarget.style.opacity = 1}
                    onMouseOut={(e) => e.currentTarget.style.opacity = 0}
                >
                    <div style={{
                        background: 'white',
                        borderRadius: '50%',
                        padding: '1rem',
                        color: 'var(--primary)',
                        display: 'flex'
                    }}>
                        <Play fill="currentColor" size={24} />
                    </div>
                </div>

                <div style={{
                    position: 'absolute',
                    bottom: '0.5rem',
                    right: '0.5rem',
                    background: 'rgba(0,0,0,0.8)',
                    color: 'white',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '0.25rem',
                    fontSize: '0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                }}>
                    <Clock size={12} />
                    {video.duration}
                </div>
            </Link>

            <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <span style={{
                        fontSize: '0.65rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        background: 'rgba(99, 102, 241, 0.2)',
                        color: '#a5b4fc',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '1rem',
                        fontWeight: '700',
                        border: '1px solid rgba(99, 102, 241, 0.3)'
                    }}>
                        {video.classLevel}
                    </span>
                    <span style={{
                        fontSize: '0.65rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        background: 'rgba(51, 65, 85, 0.5)',
                        color: 'var(--text-muted)',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '1rem',
                        fontWeight: '700'
                    }}>
                        {video.subject}
                    </span>
                </div>

                <h3 style={{ fontSize: '1.1rem', margin: '0 0 0.5rem 0', fontWeight: '600', lineHeight: '1.4' }}>
                    <Link to={`/watch/${video.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                        {video.title}
                    </Link>
                </h3>

                <p style={{ margin: '0 0 1rem 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    {video.topic}
                </p>

                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Link
                        to={`/watch/${video.id}`}
                        style={{
                            textDecoration: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            color: 'var(--primary)',
                            fontSize: '0.9rem',
                            fontWeight: '500'
                        }}
                    >
                        Watch Lesson <ArrowRight size={16} />
                    </Link>

                    <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            color: 'var(--text-muted)',
                            display: 'flex',
                            alignItems: 'center',
                            padding: '0.5rem',
                            borderRadius: '50%',
                            transition: 'background 0.2s'
                        }}
                        title="Watch on External Site"
                        onMouseOver={(e) => {
                            e.currentTarget.style.color = 'var(--text-main)';
                            e.currentTarget.style.background = 'var(--surface-light)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.color = 'var(--text-muted)';
                            e.currentTarget.style.background = 'transparent';
                        }}
                    >
                        <ExternalLink size={18} />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default VideoCard;
