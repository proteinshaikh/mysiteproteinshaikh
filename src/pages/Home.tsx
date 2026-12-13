import React, { JSX } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

const ME = [
    { to: '/about',        label: 'About'        },
    { to: '/cv',           label: 'CV'           },
    { to: '/cover-letter', label: 'Cover Letter' },
    { to: '/contact',      label: 'Contact'      },
    { href: 'https://linkedin.com/in/proteinshaikh', label: 'LinkedIn' },
];

const WORK = [
    { to: '/learnings', label: 'Writings'  },
    { to: '/books',     label: 'Bookshelf' },
    { href: 'https://medium.com/@proteinshaikh', label: 'Medium' },
    { href: 'https://github.com/proteinshaikh',  label: 'GitHub' },
];

function LinkList({ items }: { items: { to?: string; href?: string; label: string }[] }) {
    return (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: 2.2 }}>
            {items.map(({ to, href, label }) =>
                to ? (
                    <li key={label}><Link to={to}>{label}</Link></li>
                ) : (
                    <li key={label}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
                )
            )}
        </ul>
    );
}

export default function Home(): JSX.Element {
    return (
        <>
            <Helmet><title>Zeeshan Shaikh</title></Helmet>
            <div className="page">
                <div className="home-hero">
                    <img src={`${process.env.PUBLIC_URL}/fit.jpeg`} alt="Zeeshan Shaikh" className="bw" />
                    <div className="home-hero-text">
                        <h1>Zeeshan Shaikh</h1>
                        <p>software engineer · curious</p>
                        <p style={{ color: '#555' }}>🇦🇪 Dubai, UAE</p>
                    </div>
                </div>

                <hr style={{ margin: '20px 0' }} />

                <div className="home-cols">
                    <div>
                        <p style={{ fontWeight: 'bold', marginBottom: 8 }}>Me</p>
                        <LinkList items={ME} />
                    </div>
                    <div>
                        <p style={{ fontWeight: 'bold', marginBottom: 8 }}>Work & Writings</p>
                        <LinkList items={WORK} />
                    </div>
                </div>
            </div>
        </>
    );
}
