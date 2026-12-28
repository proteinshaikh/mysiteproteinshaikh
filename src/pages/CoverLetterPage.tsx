import React, { JSX } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

export default function CoverLetterPage(): JSX.Element {
    return (
        <>
            <Helmet><title>Cover Letter · Zeeshan Shaikh</title></Helmet>
            <PageHeader title="Cover Letter">Zeeshan Shaikh · Dubai, UAE · <a href="mailto:ershaikhzeeshan@gmail.com">ershaikhzeeshan@gmail.com</a></PageHeader>
            <div className="page">
                <p>Dear Hiring Manager,</p>

                <p>
                    I am a Senior Software Developer with over 10 years of experience building backend systems
                    in Java and Spring Boot, primarily within banking and fintech. I am currently based in Dubai,
                    where I work at Mashreq Bank on microservices that power money-transfer and payment applications.
                </p>

                <p>
                    My career has taken me through LTIMindtree, IBM, Deloitte, Innovations Group, and Mashreq Bank.
                    Across these roles I have designed and delivered production-grade systems - REST APIs, event-driven
                    architectures with Kafka, cloud deployments on Azure, and integrations with third-party financial
                    platforms. I care about code that is reliable, readable, and built to last.
                </p>

                <p>
                    Beyond engineering, I am a long-term investor with a strong interest in business fundamentals,
                    compounding, and capital allocation. I read widely - across technology, history, and finance -
                    and I write about what I learn. I believe curiosity and intellectual honesty are as important
                    as technical skill.
                </p>

                <p>
                    I am open to senior backend engineering roles, technical leadership positions, and consulting
                    engagements where I can contribute to meaningful systems. I work well in small, focused teams
                    and value clarity of purpose over process overhead.
                </p>

                <p>
                    I would welcome the opportunity to speak further. Please find my CV attached or available
                    at <Link to="/cv">proteinshaikh.com/cv</Link>.
                </p>

                <p>
                    Regards,<br />
                    <strong>Zeeshan Shaikh</strong><br />
                    <a href="mailto:ershaikhzeeshan@gmail.com">ershaikhzeeshan@gmail.com</a> ·{' '}
                    <a href="tel:+971557436491">+971 55 743 6491</a> ·{' '}
                    <a href="https://linkedin.com/in/proteinshaikh" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </p>
            </div>
        </>
    );
}
