import React from 'react';
import { NavLink } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

const Navbar = () => {
    return (

        <nav className="glass-panel navbar">
            <div className="container navbar-container">
                <NavLink to="/" className="navbar-brand">
                    <div className="brand-logo">
                        <GraduationCap size={28} />
                    </div>
                    <span className="brand-text">
                        SmartLearn
                    </span>
                </NavLink>


            </div>
        </nav>
    );
};

export default Navbar;
