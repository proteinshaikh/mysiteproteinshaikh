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
    { title: 'How I Lost 20kg — The Science Behind Calorie Deficit',       tag: 'Fitness',     readTime: 'Coming soon' },
    { title: 'Microservices in Production — Lessons from Banking',          tag: 'Engineering', readTime: 'Coming soon' },
    { title: "Warren Buffett's Mental Models — What I Actually Apply",      tag: 'Investing',   readTime: 'Coming soon' },
    { title: 'Spring Boot Internals — What Happens When You Hit Run',       tag: 'Engineering', readTime: 'Coming soon' },
];

export default function LearningsPage(): JSX.Element {
    return (
        <>
            <Helmet><title>Learnings · Zeeshan Shaikh</title></Helmet>
            <div className="page">
                <h1>Learnings</h1>
                <p>Articles on engineering, investing and fitness — written from experience, not theory.</p>
                <hr style={{ margin: '16px 0' }} />
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {ARTICLES.map(({ title, tag, readTime, to }) => (
                        <li key={title} style={{ marginBottom: 12, borderBottom: '1px solid #eee', paddingBottom: 12 }}>
                            {to ? (
                                <Link to={to} style={{ color: '#00f', fontWeight: 'bold' }}>{title}</Link>
                            ) : (
                                <span style={{ color: '#555', fontWeight: 'bold' }}>{title}</span>
                            )}
                            <span style={{ marginLeft: 8, fontSize: 12, color: '#888' }}>[{tag}] · {readTime}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}
