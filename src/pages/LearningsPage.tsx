import React, { JSX } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import writings from '../data/writings';

export default function LearningsPage(): JSX.Element {
    return (
        <>
            <Helmet><title>Writings · Zeeshan Shaikh</title></Helmet>
            <PageHeader title="Writings">On engineering and investing - written from experience, not theory.</PageHeader>
            <div className="page">
                <ul className="writings">
                    {writings.map(({ title, tag, readTime, to }) => (
                        <li key={title}>
                            <Link to={to} className="feature">{title}</Link>
                            <p className="muted">{tag} · {readTime}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}
