import React, { JSX } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { SECTIONS } from '../data/sections';
import { YELLOW, CARMINE, GREEN, LAVENDER } from '../data/palette';
import books from '../data/books';
import experience from '../data/experience';
import writings from '../data/writings';

const ELSEWHERE = [
    { href: 'https://medium.com/@proteinshaikh',      label: 'Medium',   colour: LAVENDER, width: 78 },
    { href: 'https://github.com/proteinshaikh',       label: 'GitHub',   colour: CARMINE, width: 90 },
    { href: 'https://linkedin.com/in/proteinshaikh',  label: 'LinkedIn', colour: GREEN, width: 100 },
];

const COVERS = [YELLOW, GREEN, LAVENDER];

export default function Home(): JSX.Element {
    return (
        <>
            <Helmet><title>Zeeshan Shaikh</title></Helmet>

            <section className="hero">
                <div className="wrap hero-text">
                    <h1>Zeeshan Shaikh</h1>
                    <p>Senior software developer in Dubai, originally from Mumbai. I build backend systems, invest quietly, and read a lot.</p>
                </div>
                <div className="shelf">
                    <nav className="spines" aria-label="Pages on the shelf">
                        {SECTIONS.map(({ to, label, colour, height, width }) => (
                            <Link key={to} to={to} className="spine" style={{ ...colour, height: `${height}%`, flexGrow: width }}>
                                <span>{label}</span>
                            </Link>
                        ))}
                    </nav>
                    <div className="shelf-end">
                        <figure className="frame">
                            <img src={`${process.env.PUBLIC_URL}/portrait.jpg`} alt="Zeeshan Shaikh" width="675" height="900" />
                            <figcaption>curious</figcaption>
                        </figure>
                        <div className="stack">
                            {ELSEWHERE.map(({ href, label, colour, width }) => (
                                <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{ ...colour, width: `${width}%` }}>{label}</a>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="band">
                <div className="wrap">
                    <h2>Ten years in banking and fintech backends</h2>
                    <ol className="jobs">
                        {experience.map(({ role, company, period }) => (
                            <li key={company}>
                                <strong>{company}</strong>
                                <span>{role}</span>
                                <span>{period}</span>
                            </li>
                        ))}
                    </ol>
                    <Link to="/cv" className="btn">Read the full CV</Link>
                </div>
            </section>

            <section className="band band-carmine">
                <div className="wrap">
                    <h2>Reading now</h2>
                    <div className="covers">
                        {books.filter(b => b.status === 'reading').map((b, i) => (
                            <article key={b.title}>
                                <div className="cover" style={COVERS[i % COVERS.length]}>
                                    <h3>{b.title}</h3>
                                    <p>{b.author}</p>
                                </div>
                                <p>{b.reason}</p>
                            </article>
                        ))}
                    </div>
                    <Link to="/books" className="btn">See all {books.length} books</Link>
                </div>
            </section>

            <section className="band band-yellow">
                <div className="wrap">
                    <h2>Latest writing</h2>
                    <Link to={writings[0].to} className="feature">{writings[0].title}</Link>
                    <p>{writings[0].tag} · {writings[0].readTime}</p>
                </div>
            </section>
        </>
    );
}
