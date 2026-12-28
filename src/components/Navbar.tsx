import React, { JSX } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { SECTIONS } from '../data/sections';

function Navbar(): JSX.Element {
    return (
        <nav className="site-nav" aria-label="Main">
            <div className="wrap">
                <Link to="/" className="site-name">proteinshaikh.com</Link>
                <div className="site-links">
                    {SECTIONS.map(({ to, label }) => (
                        <NavLink key={to} to={to}>{label}</NavLink>
                    ))}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
