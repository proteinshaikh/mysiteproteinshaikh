import React, { JSX } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

const LINKS: { to?: string; href?: string; label: string }[] = [
    { to: '/about',     label: 'About Me' },
    { to: '/resume',    label: 'Resume' },
    { to: '/learnings', label: 'Learnings & Articles' },
    { to: '/books',     label: 'Bookshelf' },
    { to: '/contact',   label: 'Contact' },
    { href: 'https://www.youtube.com/@proteinshaikhs', label: 'YouTube — @proteinshaikhs' },
    { href: 'https://linkedin.com/in/proteinshaikh',   label: 'LinkedIn' },
    { href: 'https://medium.com/@proteinshaikh',       label: 'Medium' },
    { href: 'https://github.com/proteinshaikh',        label: 'GitHub' },
];

export default function Home(): JSX.Element {
    return (
        <>
            <Helmet><title>Zeeshan Shaikh — Developer · Lifter · Investor</title></Helmet>
            <div className="page">
                <div className="home-hero">
                    <img
                        src={`${process.env.PUBLIC_URL}/fit.jpeg`}
                        alt="Zeeshan Shaikh"
                    />
                    <div className="home-hero-text">
                        <h1>Zeeshan Shaikh</h1>
                        <p>Senior Software Developer · Powerlifter · Investor</p>
                        <p style={{ color: '#555' }}>Dubai, UAE</p>
                    </div>
                </div>
                <hr style={{ marginBottom: 20 }} />
                <ul className="home-links">
                    {LINKS.map(({ to, href, label }) =>
                        to ? (
                            <li key={label}><Link to={to}>{label}</Link></li>
                        ) : (
                            <li key={label}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
                        )
                    )}
                </ul>
            </div>
        </>
    );
}
