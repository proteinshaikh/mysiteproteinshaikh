import React, { JSX } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

export default function AboutPage(): JSX.Element {
    return (
        <>
            <Helmet><title>About · Zeeshan Shaikh</title></Helmet>
            <PageHeader title="About Me" />
            <div className="page about">
                <img src={`${process.env.PUBLIC_URL}/portrait.jpg`} alt="Zeeshan Shaikh" width="675" height="900" />
                <div>
                    <p className="lead">Software engineer based in Dubai. Originally from Mumbai, India.</p>
                    <p className="lead">I build backend systems, invest quietly, and read a lot.</p>
                    <p className="actions">
                        <Link to="/contact" className="btn">Say hello</Link>
                        <Link to="/learnings">Read my writings</Link>
                        <Link to="/cv">View CV</Link>
                    </p>
                </div>
            </div>
        </>
    );
}
