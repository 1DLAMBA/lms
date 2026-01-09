import React from 'react';
import { NavLink } from 'react-router-dom';
import { GraduationCap, LayoutDashboard, Settings } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="glass-panel" style={{
            position: 'sticky',
            top: 0,
            zIndex: 50,
            marginBottom: '2.5rem',
            borderRadius: '0 0 var(--radius) var(--radius)',
            borderTop: 'none',
            borderLeft: 'none',
            borderRight: 'none',
            background: 'rgba(15, 23, 42, 0.8)'
        }}>
            <div className="container" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '5rem'
            }}>
                <NavLink to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                        width: '2.75rem',
                        height: '2.75rem',
                        background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                        borderRadius: '0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        boxShadow: '0 0 15px rgba(99, 102, 241, 0.5)'
                    }}>
                        <GraduationCap size={28} />
                    </div>
                    <span style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.025em' }}>
                        SmartLearn
                    </span>
                </NavLink>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <NavLink
                        to="/"
                        className={({ isActive }) => `btn ${isActive ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ textDecoration: 'none' }}
                        end
                    >
                        <LayoutDashboard size={18} />
                        Student View
                    </NavLink>

                    <NavLink
                        to="/admin"
                        className={({ isActive }) => `btn ${isActive ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ textDecoration: 'none' }}
                    >
                        <Settings size={18} />
                        Admin View
                    </NavLink>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
