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
    {
        title: 'How I Lost 20kg — The Science Behind Calorie Deficit',
        tag: 'Fitness',
        readTime: '12 min read',
        to: '/articles/calorie-deficit',
    },
    {
        title: 'Microservices in Production — Lessons from Banking',
        tag: 'Engineering',
        readTime: '14 min read',
        to: '/articles/microservices',
    },
    {
        title: "Warren Buffett's Mental Models — What I Actually Apply",
        tag: 'Investing',
        readTime: '13 min read',
        to: '/articles/buffett-mental-models',
    },
    {
        title: 'Spring Boot Internals — What Happens When You Hit Run',
        tag: 'Engineering',
        readTime: '16 min read',
        to: '/articles/spring-boot-internals',
    },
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
                            <Link to={to} style={{ color: '#00f', fontWeight: 'bold' }}>{title}</Link>
                            <span style={{ marginLeft: 8, fontSize: 12, color: '#888' }}>[{tag}] · {readTime}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}
