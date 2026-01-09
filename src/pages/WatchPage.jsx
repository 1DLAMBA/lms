import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useVideos } from '../context/videoContext';
import VideoPlayer from '../components/VideoPlayer';
import { ArrowLeft, BookOpen, Clock, ExternalLink } from 'lucide-react';

const WatchPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { videos } = useVideos();

    const video = videos.find(v => v.id === id);

    // Redirect if video not found (after initial load check)
    useEffect(() => {
        if (!video && videos.length > 0) {
            // Only redirect if videos have supposedly loaded but this one isn't there
            // In a real app we'd have a loading state for fetching individual video
        }
    }, [video, videos, navigate]);

    if (!video) {
        return (
            <div className="container" style={{ paddingTop: '4rem', textAlign: 'center' }}>
                <h2>Video not found</h2>
                <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem', textDecoration: 'none' }}>
                    Back to Dashboard
                </Link>
            </div>
        );
    }

    // Related videos (Same subject, excluding current)
    const relatedVideos = videos
        .filter(v => v.subject === video.subject && v.id !== video.id)
        .slice(0, 5);

    return (
        <div className="container fade-in" style={{ paddingBottom: '4rem' }}>
            <button
                onClick={() => navigate(-1)}
                className="btn btn-secondary"
                style={{ marginBottom: '1.5rem' }}
            >
                <ArrowLeft size={18} /> Back
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '2rem', alignItems: 'start' }}>

                {/* Main Player Section */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <VideoPlayer url={video.url} title={video.title} />

                    <div className="glass-panel" style={{ padding: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                            <div>
                                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                                    <span style={{
                                        background: 'var(--primary)',
                                        color: 'white',
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '2rem',
                                        fontSize: '0.85rem',
                                        fontWeight: 600
                                    }}>
                                        {video.classLevel}
                                    </span>
                                    <span style={{
                                        background: 'var(--surface-light)',
                                        color: 'var(--text-muted)',
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '2rem',
                                        fontSize: '0.85rem',
                                        fontWeight: 600
                                    }}>
                                        {video.subject}
                                    </span>
                                </div>

                                <h1 style={{ fontSize: '2rem', margin: '0 0 0.5rem 0', fontWeight: '800' }}>{video.title}</h1>
                                <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', margin: 0 }}>
                                    Topic: <span style={{ color: 'var(--text-main)' }}>{video.topic}</span>
                                </p>
                            </div>

                            <a
                                href={video.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-secondary"
                                style={{ flexShrink: 0, marginTop: '1rem' }}
                                title="Watch on External Site"
                            >
                                <ExternalLink size={18} /> Open External
                            </a>
                        </div>
                    </div>
                </div>

                {/* Sidebar / Up Next */}
                <div>
                    <h3 style={{ margin: '0 0 1rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <BookOpen size={20} color="var(--primary)" />
                        More in {video.subject}
                    </h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {relatedVideos.length > 0 ? relatedVideos.map(rel => (
                            <Link
                                key={rel.id}
                                to={`/watch/${rel.id}`}
                                className="glass-panel"
                                style={{
                                    padding: '1rem',
                                    textDecoration: 'none',
                                    color: 'inherit',
                                    display: 'flex',
                                    gap: '1rem',
                                    transition: 'background 0.2s',
                                    border: '1px solid transparent'
                                }}
                            >
                                <div style={{ width: '100px', flexShrink: 0, aspectRatio: '16/9', borderRadius: '0.5rem', overflow: 'hidden' }}>
                                    <img src={rel.thumbnail} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '0.95rem', lineHeight: '1.3' }}>{rel.title}</h4>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                        <Clock size={12} /> {rel.duration}
                                    </div>
                                </div>
                            </Link>
                        )) : (
                            <div style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
                                No other videos in this subject.
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default WatchPage;
