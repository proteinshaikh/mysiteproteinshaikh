import React, { JSX } from 'react';
import { Helmet } from 'react-helmet';
import PageHeader from '../components/PageHeader';
import experience from '../data/experience';

export default function CVPage(): JSX.Element {
    return (
        <>
            <Helmet><title>CV · Zeeshan Shaikh</title></Helmet>
            <PageHeader title="Curriculum Vitae">Zeeshan Shaikh · Senior Software Developer</PageHeader>
            <div className="page">
                <p>
                    📍 Dubai, UAE ·{' '}
                    <a href="tel:+971557436491">+971 55 743 6491</a> ·{' '}
                    <a href="mailto:ershaikhzeeshan@gmail.com">ershaikhzeeshan@gmail.com</a> ·{' '}
                    <a href="https://github.com/proteinshaikh" target="_blank" rel="noopener noreferrer">GitHub</a> ·{' '}
                    <a href="https://linkedin.com/in/proteinshaikh" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </p>

                <h2>Profile</h2>
                <p>
                    Senior Java Backend Developer with 10+ years of experience building scalable microservices and
                    high-performance backend systems in banking and fintech. Java 8+, Spring Boot, REST APIs, JPA,
                    Kafka, SQL, Azure, Docker, Kubernetes.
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
                                    <th scope="row">{label}</th>
                                    <td>{items}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <h2>Experience</h2>
                {experience.map(({ role, company, period, points }) => (
                    <div key={company} className="job">
                        <h3>{role}</h3>
                        <p className="muted">{company} · {period}</p>
                        <ul>{points.map(p => <li key={p}>{p}</li>)}</ul>
                    </div>
                ))}

                <h2>Education</h2>
                <p>
                    <strong>Bachelor of Engineering</strong> - University of Mumbai (2012-2016)<br />
                    Microsoft Certified: Azure Fundamentals
                </p>
            </div>
        </>
    );
}
