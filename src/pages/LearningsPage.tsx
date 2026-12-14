import React, { JSX } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

const ARTICLES = [
    {
        title: "ETF Investing: A Beginner's Guide to Building Wealth",
        tag: 'Investing',
        readTime: '15 min read',
        to: '/articles/etf-investing',
    },
];

export default function LearningsPage(): JSX.Element {
    return (
        <>
            <Helmet><title>Writings · Zeeshan Shaikh</title></Helmet>
            <div className="page">
                <h1>Writings</h1>
                <p>On engineering and investing - written from experience, not theory.</p>
                <hr style={{ margin: '16px 0' }} />
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {ARTICLES.map(({ title, tag, readTime, to }) => (
                        <li key={title} style={{ marginBottom: 12, borderBottom: '1px solid #eee', paddingBottom: 12 }}>
                            <Link to={to} style={{ color: '#00f', fontWeight: 'bold' }}>{title}</Link>
                            <span style={{ marginLeft: 8, fontSize: 12, color: '#888' }}>[{tag}] · {readTime}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}
