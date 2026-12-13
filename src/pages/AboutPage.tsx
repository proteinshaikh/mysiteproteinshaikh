import React, { JSX } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

export default function AboutPage(): JSX.Element {
    return (
        <>
            <Helmet><title>About · Zeeshan Shaikh</title></Helmet>
            <div className="page">
                <h1>About Me</h1>
                <p>Software engineer based in Dubai. Originally from Mumbai, India.</p>
                <p>I build backend systems, invest quietly, and read a lot.</p>

                <hr style={{ margin: '24px 0' }} />
                <p>
                    <Link to="/contact">Say hello</Link>
                    {' · '}
                    <Link to="/learnings">Read my writings</Link>
                    {' · '}
                    <Link to="/cv">View CV</Link>
                </p>
            </div>
        </>
    );
}
