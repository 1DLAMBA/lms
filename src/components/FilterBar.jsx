import React from 'react';
import { CLASSES, SUBJECTS } from '../data/mockData';
import { Filter } from 'lucide-react';

const FilterBar = ({ filters, onFilterChange }) => {
    const handleClassChange = (e) => {
        onFilterChange({ ...filters, classLevel: e.target.value });
    };

    const handleSubjectChange = (e) => {
        // Reset topic when subject changes
        onFilterChange({ ...filters, subject: e.target.value, topic: '' });
    };

    const handleTopicChange = (e) => {
        onFilterChange({ ...filters, topic: e.target.value });
    };

    const availableTopics = filters.subject ? SUBJECTS[filters.subject] : [];

    return (
        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: 'var(--primary)' }}>
                <Filter size={20} />
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Filter Content</h3>
            </div>

            <div className="grid-auto-fit" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Class Level</label>
                    <select
                        className="form-control"
                        value={filters.classLevel}
                        onChange={handleClassChange}
                    >
                        <option value="">All Classes</option>
                        {CLASSES.map(c => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Subject</label>
                    <select
                        className="form-control"
                        value={filters.subject}
                        onChange={handleSubjectChange}
                    >
                        <option value="">All Subjects</option>
                        {Object.keys(SUBJECTS).map(s => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Topic</label>
                    <select
                        className="form-control"
                        value={filters.topic}
                        onChange={handleTopicChange}
                        disabled={!filters.subject}
                        style={{ opacity: !filters.subject ? 0.5 : 1, cursor: !filters.subject ? 'not-allowed' : 'pointer' }}
                    >
                        <option value="">All Topics</option>
                        {availableTopics.map(t => (
                            <option key={t} value={t}>{t}</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
};

export default FilterBar;
