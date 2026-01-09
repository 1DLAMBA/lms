import React, { useState } from 'react';
import { useVideos } from '../context/videoContext';
import { CLASSES, SUBJECTS } from '../data/mockData';
import { Plus, Trash2, Video } from 'lucide-react';

const AdminDashboard = () => {
    const { videos, addVideo, deleteVideo } = useVideos();
    const [uploadMode, setUploadMode] = useState('url'); // 'url' or 'file'
    const [formData, setFormData] = useState({
        title: '',
        classLevel: CLASSES[0],
        subject: Object.keys(SUBJECTS)[0],
        topic: SUBJECTS[Object.keys(SUBJECTS)[0]][0],
        url: '',
        duration: '10:00' // default
    });

    const handleSubjectChange = (e) => {
        const newSubject = e.target.value;
        setFormData({
            ...formData,
            subject: newSubject,
            topic: SUBJECTS[newSubject][0] // Reset topic to first in new subject
        });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const fileUrl = URL.createObjectURL(file);
            setFormData({ ...formData, url: fileUrl });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simple thumbnail generation
        const thumbnail = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80';

        addVideo({
            ...formData,
            thumbnail,
            isLocal: uploadMode === 'file'
        });

        setFormData(prev => ({
            ...prev,
            title: '',
            url: ''
        }));

        alert('Video added successfully!');
    };

    return (
        <div className="container fade-in" style={{ paddingBottom: '4rem' }}>
            <div className="page-header">
                <h1 className="page-title">Admin Dashboard</h1>
                <p className="page-subtitle">Manage video content and library resources</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '2rem', alignItems: 'start' }}>

                {/* ADD VIDEO FORM */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                        <Plus size={24} />
                        <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Add New Video</h2>
                    </div>

                    <div style={{ display: 'flex', background: 'var(--surface)', padding: '0.25rem', borderRadius: '0.5rem', marginBottom: '1.5rem' }}>
                        <button
                            type="button"
                            className={`btn ${uploadMode === 'url' ? 'btn-primary' : ''}`}
                            style={{ flex: 1, padding: '0.4rem', fontSize: '0.85rem', background: uploadMode === 'url' ? '' : 'transparent' }}
                            onClick={() => setUploadMode('url')}
                        >
                            External Link
                        </button>
                        <button
                            type="button"
                            className={`btn ${uploadMode === 'file' ? 'btn-primary' : ''}`}
                            style={{ flex: 1, padding: '0.4rem', fontSize: '0.85rem', background: uploadMode === 'file' ? '' : 'transparent' }}
                            onClick={() => setUploadMode('file')}
                        >
                            Upload File
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Video Title</label>
                            <input
                                type="text"
                                className="form-control"
                                required
                                placeholder="e.g., Intro to Algebra"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>

                        {uploadMode === 'url' ? (
                            <div className="form-group">
                                <label className="form-label">Video URL (YouTube/Vimeo)</label>
                                <input
                                    type="url"
                                    className="form-control"
                                    required
                                    placeholder="https://..."
                                    value={formData.url}
                                    onChange={e => setFormData({ ...formData, url: e.target.value })}
                                />
                            </div>
                        ) : (
                            <div className="form-group">
                                <label className="form-label">Upload Video File</label>
                                <input
                                    type="file"
                                    accept="video/*"
                                    className="form-control"
                                    required
                                    onChange={handleFileChange}
                                />
                                <small style={{ display: 'block', marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                                    Note: Uploaded videos are stored in memory and will be lost on refresh.
                                </small>
                            </div>
                        )}

                        <div className="form-group">
                            <label className="form-label">Class Level</label>
                            <select
                                className="form-control"
                                value={formData.classLevel}
                                onChange={e => setFormData({ ...formData, classLevel: e.target.value })}
                            >
                                {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Subject</label>
                            <select
                                className="form-control"
                                value={formData.subject}
                                onChange={handleSubjectChange}
                            >
                                {Object.keys(SUBJECTS).map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Topic</label>
                            <select
                                className="form-control"
                                value={formData.topic}
                                onChange={e => setFormData({ ...formData, topic: e.target.value })}
                            >
                                {SUBJECTS[formData.subject].map(t => <option key={t} value={t}>{t}</option>)}
                            </select>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                            Add Video Strategy
                        </button>
                    </form>
                </div>

                {/* VIDEOS LIST */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', color: 'var(--secondary)' }}>
                        <Video size={24} />
                        <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Library Content ({videos.length})</h2>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {videos.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No videos in library.</p>}

                        {videos.map(video => (
                            <div key={video.id} style={{
                                display: 'flex',
                                gap: '1rem',
                                padding: '1rem',
                                background: 'var(--surface)',
                                borderRadius: 'var(--radius)',
                                border: '1px solid var(--border)'
                            }}>
                                <img
                                    src={video.thumbnail}
                                    alt=""
                                    style={{ width: '80px', height: '45px', objectFit: 'cover', borderRadius: '4px' }}
                                />
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '1rem' }}>{video.title}</h4>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                        {video.classLevel} • {video.subject}
                                    </div>
                                </div>
                                <button
                                    onClick={() => deleteVideo(video.id)}
                                    className="btn btn-danger"
                                    style={{ padding: '0.5rem' }}
                                    title="Delete Video"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AdminDashboard;
