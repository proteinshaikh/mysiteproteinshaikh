import React, { JSX } from 'react';
import { Helmet } from 'react-helmet';

export default function ResumePage(): JSX.Element {
    return (
        <>
            <Helmet><title>Resume · Zeeshan Shaikh</title></Helmet>
            <div className="page">
                <h1>Zeeshan Shaikh</h1>
                <p>
                    Senior Software Developer · Java · Spring Boot · Microservices · Banking &amp; FinTech<br />
                    📍 Dubai, UAE ·{' '}
                    <a href="tel:+971557436491">+971 55 743 6491</a> ·{' '}
                    <a href="mailto:ershaikhzeeshan@gmail.com">ershaikhzeeshan@gmail.com</a> ·{' '}
                    <a href="https://github.com/proteinshaikh" target="_blank" rel="noopener noreferrer">GitHub</a> ·{' '}
                    <a href="https://linkedin.com/in/proteinshaikh" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </p>

                <hr />

                <h2>Profile</h2>
                <p>
                    Senior Java Backend Developer with 10+ years of experience focused on scalable microservices and
                    high-performance backend systems. Java 8+, Spring Boot, REST APIs, JPA, Kafka, SQL, Azure, Docker, Kubernetes.
                    Banking and financial applications.
                </p>

                <h2>Core Technology</h2>
                <div className="table-scroll">
                    <table>
                        <tbody>
                            {[
                                ['Languages',        'Java 8+, Core Java, Multithreading, Collections'],
                                ['Backend',          'Spring Boot, Spring Cloud, JPA, REST APIs, Microservices'],
                                ['Messaging',        'Apache Kafka'],
                                ['Cloud / Platform', 'Microsoft Azure, Docker, Kubernetes, OpenShift'],
                                ['Databases',        'Oracle SQL, MongoDB'],
                                ['Testing',          'JUnit, Unit Testing, Integration Testing'],
                                ['CI/CD & Tools',    'Jenkins, GitLab, GitHub, Jira'],
                                ['Observability',    'Dynatrace, Grafana, Azure Application Insights'],
                            ].map(([label, items]) => (
                                <tr key={label}>
                                    <td style={{ whiteSpace: 'nowrap', color: '#555' }}>{label}</td>
                                    <td>{items}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <h2>Experience</h2>
                {[
                    {
                        role: 'Senior Software Developer', company: 'Mashreq Bank, Dubai', period: '2023 – Present',
                        points: [
                            'Designed and maintained Java/Spring Boot microservices for money-transfer applications.',
                            'Implemented secure REST APIs for microservices and external system communication.',
                            'Integrated third-party payment gateways and financial APIs.',
                        ],
                    },
                    {
                        role: 'Software Developer', company: 'Innovations Group UAE', period: '2023 (5 months)',
                        points: [
                            'Microservices for a high-traffic banking and travel-card application.',
                            'Login, onboarding, card management, fund transfers and loyalty programs.',
                        ],
                    },
                    {
                        role: 'Software Developer', company: 'Deloitte', period: '2020 – 2023',
                        points: [
                            'Custom logging and monitoring using Azure Application Insights.',
                            'Reusable API wrappers and microservice maintenance.',
                        ],
                    },
                    {
                        role: 'Senior System Engineer', company: 'IBM', period: '2020 (7 months)',
                        points: ['Microservices architecture design and component definition.'],
                    },
                    {
                        role: 'Software Developer', company: 'LTIMindtree', period: '2016 – 2020',
                        points: [
                            "Developed 'My Task' feature for task tracking.",
                            'Core modules in Java 8+, Spring Boot, microservices.',
                        ],
                    },
                ].map(({ role, company, period, points }) => (
                    <div key={company} style={{ marginBottom: 16 }}>
                        <strong>{role}</strong> — {company} <span style={{ color: '#888', fontSize: 13 }}>({period})</span>
                        <ul style={{ margin: '4px 0 0 20px' }}>
                            {points.map(p => <li key={p} style={{ fontSize: 14 }}>{p}</li>)}
                        </ul>
                    </div>
                ))}

                <h2>Education</h2>
                <p>
                    <strong>Bachelor of Engineering</strong> — University of Mumbai (2012–2016)<br />
                    🏅 Microsoft Certified: Azure Fundamentals
                </p>
            </div>
        </>
    );
}
