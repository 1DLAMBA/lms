import React, { useState } from 'react';
import { useVideos } from '../context/videoContext';
import FilterBar from '../components/FilterBar';
import VideoCard from '../components/VideoCard';
import { BookOpen } from 'lucide-react';

const StudentDashboard = () => {
    const { videos } = useVideos();
    const [filters, setFilters] = useState({
        classLevel: '',
        subject: '',
        topic: ''
    });

    const filteredVideos = videos.filter(video => {
        return (
            (!filters.classLevel || video.classLevel === filters.classLevel) &&
            (!filters.subject || video.subject === filters.subject) &&
            (!filters.topic || video.topic === filters.topic)
        );
    });

    return (
        <div className="container" style={{ paddingBottom: '4rem' }}>
            <div className="page-header">
                <h1 className="page-title">Start Learning</h1>
                <p className="page-subtitle">Access hundreds of video lessons tailored for your success</p>
            </div>

            <FilterBar filters={filters} onFilterChange={setFilters} />

            <div style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
                Showing {filteredVideos.length} lesson{filteredVideos.length !== 1 ? 's' : ''}
            </div>

            {filteredVideos.length > 0 ? (
                <div className="grid-auto-fit">
                    {filteredVideos.map(video => (
                        <VideoCard key={video.id} video={video} />
                    ))}
                </div>
            ) : (
                <div className="glass-panel" style={{
                    padding: '4rem 2rem',
                    textAlign: 'center',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1rem'
                }}>
                    <BookOpen size={48} style={{ opacity: 0.5 }} />
                    <h3>No lessons found</h3>
                    <p>Try adjusting your filters to find more content.</p>
                    <button
                        className="btn btn-secondary"
                        onClick={() => setFilters({ classLevel: '', subject: '', topic: '' })}
                    >
                        Clear All Filters
                    </button>
                </div>
            )}
        </div>
    );
};

export default StudentDashboard;
