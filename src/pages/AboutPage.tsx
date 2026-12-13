import React, { JSX } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

export default function AboutPage(): JSX.Element {
    return (
        <>
            <Helmet><title>About · Zeeshan Shaikh</title></Helmet>
            <div className="page">
                <h1>About Me</h1>
                <p>
                    I'm a software engineer with 10+ years building backend systems - mostly Java and Spring Boot,
                    mostly in banking and fintech, currently at <strong>Mashreq Bank in Dubai</strong>.
                    I moved to Dubai from Mumbai. I care about systems that are reliable, readable and built to last.
                </p>

                <h2>The Engineer</h2>
                <p>I started writing Java in 2016 at LTIMindtree. Since then: IBM, Deloitte, Innovations Group, Mashreq Bank. My focus is backend architecture - microservices, Kafka, REST APIs, Azure.</p>
                <div className="table-scroll">
                    <table>
                        <tbody>
                            {[
                                ['2023 – Present', 'Senior Software Developer', 'Mashreq Bank, Dubai'],
                                ['2023',           'Software Developer',        'Innovations Group, UAE'],
                                ['2020 – 2023',    'Software Developer',        'Deloitte'],
                                ['2020',           'Senior System Engineer',    'IBM'],
                                ['2016 – 2020',    'Software Developer',        'LTIMindtree'],
                            ].map(([period, role, place]) => (
                                <tr key={period}>
                                    <td style={{ whiteSpace: 'nowrap', color: '#555' }}>{period}</td>
                                    <td>{role}</td>
                                    <td style={{ color: '#555' }}>{place}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <h2>The Lifter</h2>
                <p>I lost 20 kg through a calorie deficit and started powerlifting. Squat, bench, deadlift - four times a week. Consistency over intensity. Show up even when you don't feel like it.</p>

                <h2>The Investor</h2>
                <p>I invest the way I lift - slowly, deliberately. Low-cost index funds, long time horizons, no market timing. The edge isn't information - it's patience.</p>

                <hr style={{ margin: '24px 0' }} />
                <p>
                    <Link to="/contact">Say hello</Link>
                    {' · '}
                    <Link to="/learnings">Read my articles</Link>
                    {' · '}
                    <Link to="/resume">View resume</Link>
                </p>
            </div>
        </>
    );
}
