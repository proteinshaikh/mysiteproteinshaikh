import React, { JSX } from 'react';
import { Link } from 'react-router-dom';

const NAV_LINKS = [
    { to: '/',             label: 'Home'         },
    { to: '/about',        label: 'About'        },
    { to: '/cv',           label: 'CV'           },
    { to: '/cover-letter', label: 'Cover Letter' },
    { to: '/learnings',    label: 'Writings'     },
    { to: '/books',        label: 'Books'        },
    { to: '/contact',      label: 'Contact'      },
];

function Navbar(): JSX.Element {
    return (
        <nav className="site-nav">
            <div className="site-nav-inner">
                <Link to="/" style={{ fontWeight: 'bold', textDecoration: 'none', color: '#000' }}>proteinshaikh.com</Link>
                {NAV_LINKS.map(({ to, label }) => (
                    <Link key={to} to={to}>{label}</Link>
                ))}
            </div>
        </nav>
    );
}

export default Navbar;
