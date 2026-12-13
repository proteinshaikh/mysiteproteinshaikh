import React, { JSX } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import {
    BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section style={{ marginBottom: 32 }}>
            <h2 style={{ borderBottom: '1px solid #ccc', paddingBottom: 4, marginBottom: 12 }}>{title}</h2>
            {children}
        </section>
    );
}
function P({ children }: { children: React.ReactNode }) {
    return <p style={{ lineHeight: 1.8, marginBottom: 12 }}>{children}</p>;
}
function Ul({ items }: { items: React.ReactNode[] }) {
    return <ul style={{ paddingLeft: 20, lineHeight: 2, marginBottom: 12 }}>{items.map((it, i) => <li key={i}>{it}</li>)}</ul>;
}
function Callout({ children }: { children: React.ReactNode }) {
    return <div style={{ borderLeft: '4px solid #6366f1', background: '#eef2ff', padding: '10px 16px', margin: '12px 0', fontSize: 14, lineHeight: 1.7 }}>{children}</div>;
}
function ChartCard({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
    return (
        <div style={{ border: '1px solid #ccc', padding: 16, margin: '16px 0' }}>
            <p style={{ fontWeight: 'bold', marginBottom: 2 }}>{title}</p>
            {subtitle && <p style={{ fontSize: 12, color: '#888', marginBottom: 12 }}>{subtitle}</p>}
            {children}
        </div>
    );
}
function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
    return (
        <div className="table-scroll" style={{ margin: '12px 0' }}>
            <table>
                <thead><tr>{headers.map(h => <th key={h}>{h}</th>)}</tr></thead>
                <tbody>{rows.map((row, i) => <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
            </table>
        </div>
    );
}

const latencyData = [
    { service: 'Auth',     p50: 12,  p95: 45,  p99: 120 },
    { service: 'Payment',  p50: 35,  p95: 110, p99: 280 },
    { service: 'Transfer', p50: 55,  p95: 180, p99: 420 },
    { service: 'Card',     p50: 20,  p95: 65,  p99: 150 },
    { service: 'Notify',   p50: 8,   p95: 25,  p99: 60  },
];

const errorRateData = [
    { time: '00:00', rate: 0.1 },
    { time: '04:00', rate: 0.08 },
    { time: '08:00', rate: 0.3 },
    { time: '10:00', rate: 1.8 },
    { time: '10:15', rate: 4.2 },
    { time: '10:30', rate: 1.1 },
    { time: '12:00', rate: 0.2 },
    { time: '16:00', rate: 0.4 },
    { time: '20:00', rate: 0.15 },
];

const kafkaLagData = [
    { time: 'T+0',  lag: 0    },
    { time: 'T+5',  lag: 1200 },
    { time: 'T+10', lag: 8500 },
    { time: 'T+15', lag: 22000 },
    { time: 'T+20', lag: 18000 },
    { time: 'T+25', lag: 9000 },
    { time: 'T+30', lag: 2000 },
    { time: 'T+35', lag: 0    },
];

export default function MicroservicesArticle(): JSX.Element {
    return (
        <>
            <Helmet><title>Microservices in Production · Zeeshan Shaikh</title></Helmet>
            <div className="page">
                <Link to="/learnings" style={{ color: '#00f', fontSize: 14 }}>← Back to Learnings</Link>

                <div style={{ margin: '16px 0 4px' }}>
                    <span style={{ fontSize: 12, background: '#e0e7ff', color: '#3730a3', padding: '2px 8px', marginRight: 8 }}>Engineering</span>
                    <span style={{ fontSize: 12, color: '#888' }}>14 min read</span>
                </div>

                <h1 style={{ fontSize: 24, lineHeight: 1.3, marginBottom: 8 }}>
                    Microservices in Production - Lessons from Banking
                </h1>
                <p style={{ color: '#555', marginBottom: 16 }}>
                    What nobody tells you about running microservices at scale in a real financial institution. Kafka, distributed tracing, failure modes and the stuff that actually breaks.
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24, borderBottom: '1px solid #ccc', paddingBottom: 16 }}>
                    <img src={`${process.env.PUBLIC_URL}/fit.jpeg`} alt="Zeeshan Shaikh" className="bw"
                        style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                        <p style={{ margin: 0, fontWeight: 'bold', fontSize: 14 }}>Zeeshan Shaikh</p>
                        <p style={{ margin: 0, fontSize: 12, color: '#888' }}>Developer · Lifter · Investor</p>
                    </div>
                </div>

                <Section title="Context">
                    <P>I've spent the last several years building backend systems in banking - at Deloitte, Innovations Group, and Mashreq Bank. The systems handle money transfers, card management, payment gateway integrations, and real-time notifications. They run 24/7. They cannot go down.</P>
                    <P>This article is not a tutorial on how to build microservices. It's about what I've learned from running them in production, where the theory meets reality and reality usually wins.</P>
                    <Callout>The hardest problems in distributed systems are not technical. They're operational. Anyone can build a microservice. Very few teams can operate one reliably at 3am.</Callout>
                </Section>

                <Section title="1. What Microservices Actually Are (and Aren't)">
                    <P>A microservice is a small, independently deployable service that does one thing well. In a banking context, you might have separate services for authentication, account management, fund transfers, card operations, and notifications.</P>
                    <P>What microservices are not: a silver bullet. They trade one set of problems (monolith complexity) for another (distributed systems complexity). The question is which set of problems you'd rather have.</P>
                    <Ul items={[
                        <span><strong>Monolith problems:</strong> Tight coupling, slow deployments, scaling the whole app for one bottleneck.</span>,
                        <span><strong>Microservice problems:</strong> Network failures, distributed transactions, observability, service discovery, data consistency.</span>,
                    ]} />
                </Section>

                <Section title="2. Service Latency - What the Numbers Look Like">
                    <P>In production, you care about percentiles, not averages. An average response time of 50ms means nothing if 1% of requests take 2 seconds - that's thousands of users per day having a bad experience.</P>
                    <P>We track p50 (median), p95, and p99. The gap between p50 and p99 tells you how bad your tail latency is.</P>
                    <ChartCard title="Service Latency Percentiles (ms)" subtitle="p99 tail latency is what users actually experience at worst">
                        <ResponsiveContainer width="100%" height={260}>
                            <BarChart data={latencyData} barSize={18}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="service" tick={{ fontSize: 11 }} />
                                <YAxis tickFormatter={v => `${v}ms`} tick={{ fontSize: 11 }} />
                                <Tooltip formatter={(v) => `${v}ms`} />
                                <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                                <Bar dataKey="p50" name="p50 (median)" fill="#1d4ed8" radius={[3,3,0,0]} />
                                <Bar dataKey="p95" name="p95"          fill="#f59e0b" radius={[3,3,0,0]} />
                                <Bar dataKey="p99" name="p99"          fill="#ef4444" radius={[3,3,0,0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </Section>

                <Section title="3. The Incident - Error Rate Spike">
                    <P>Every team running microservices in production will have an incident. Here's a real pattern I've seen: a downstream payment gateway starts responding slowly. Your service keeps retrying. Thread pools fill up. Your service starts timing out. The error rate spikes.</P>
                    <ChartCard title="Error Rate During an Incident (%)" subtitle="A downstream timeout cascades into a service-wide error spike">
                        <ResponsiveContainer width="100%" height={240}>
                            <LineChart data={errorRateData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="time" tick={{ fontSize: 11 }} />
                                <YAxis tickFormatter={v => `${v}%`} tick={{ fontSize: 11 }} />
                                <Tooltip formatter={(v) => `${v}%`} />
                                <Line type="monotone" dataKey="rate" name="Error Rate (%)" stroke="#ef4444" strokeWidth={2.5} dot={{ r: 3 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </ChartCard>
                    <P>The fix: circuit breakers. When a downstream service fails repeatedly, stop calling it. Return a fallback. Let it recover. Resilience4j is the standard library for this in Spring Boot.</P>
                </Section>

                <Section title="4. Kafka - Event-Driven Architecture">
                    <P>We use Apache Kafka extensively for asynchronous communication between services. Instead of Service A calling Service B directly (synchronous, tight coupling), Service A publishes an event to a Kafka topic. Service B consumes it when ready.</P>
                    <Ul items={[
                        <span><strong>Decoupling:</strong> Services don't need to know about each other.</span>,
                        <span><strong>Resilience:</strong> If Service B is down, events queue up and are processed when it recovers.</span>,
                        <span><strong>Replay:</strong> You can replay events to rebuild state or debug issues.</span>,
                        <span><strong>Audit trail:</strong> In banking, every event is a record. Kafka is a natural audit log.</span>,
                    ]} />
                </Section>

                <Section title="5. Kafka Consumer Lag - The Silent Killer">
                    <P>Consumer lag is the number of messages in a Kafka topic that haven't been processed yet. In normal operation it's near zero. When a consumer slows down or crashes, lag builds up. If it builds up faster than you can process, you have a problem.</P>
                    <ChartCard title="Kafka Consumer Lag During a Consumer Slowdown" subtitle="Lag spikes when consumer processing time increases - recovers after scaling">
                        <ResponsiveContainer width="100%" height={240}>
                            <LineChart data={kafkaLagData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="time" tick={{ fontSize: 11 }} />
                                <YAxis tickFormatter={v => v >= 1000 ? `${v/1000}k` : `${v}`} tick={{ fontSize: 11 }} />
                                <Tooltip formatter={(v) => `${Number(v).toLocaleString()} messages`} />
                                <Line type="monotone" dataKey="lag" name="Consumer Lag" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 3 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </ChartCard>
                    <P>We alert on consumer lag exceeding a threshold. The fix is usually scaling consumer instances or fixing a slow database query in the consumer logic.</P>
                </Section>

                <Section title="6. Distributed Tracing">
                    <P>In a monolith, a request has one log file. In microservices, a single user request might touch 6 services. When something goes wrong, how do you find where?</P>
                    <P>Distributed tracing assigns a unique trace ID to each request. Every service logs with that ID. You can then reconstruct the full journey of a request across services.</P>
                    <P>We use Azure Application Insights. Every service propagates the trace context in HTTP headers. When an incident happens, I search by trace ID and see exactly which service, which method, and which line caused the failure.</P>
                    <Callout>Without distributed tracing, debugging a production issue in microservices is like debugging a program with no stack trace. You're guessing.</Callout>
                </Section>

                <Section title="7. Idempotency - The Most Underrated Concept">
                    <P>In banking, the same payment request must never be processed twice. Networks are unreliable. Clients retry. Services crash mid-processing. You need idempotency.</P>
                    <P>An idempotent operation produces the same result no matter how many times it's called with the same input. We implement this with idempotency keys - a unique ID sent with each request. Before processing, we check if we've seen this key before. If yes, return the cached result. If no, process and store.</P>
                    <Ul items={[
                        <span>Client generates a UUID for each payment request.</span>,
                        <span>Server checks a Redis cache or database for that UUID.</span>,
                        <span>If found: return the stored result immediately.</span>,
                        <span>If not found: process the payment, store the result against the UUID.</span>,
                    ]} />
                </Section>

                <Section title="8. Database Per Service - The Ideal vs Reality">
                    <P>The textbook says each microservice should own its own database. No shared databases. This ensures loose coupling and independent deployability.</P>
                    <P>Reality in a bank: you often inherit a shared Oracle database that's been running for 15 years. You can't just split it overnight. The pragmatic approach is to isolate access - each service only reads/writes its own schema, even if they're on the same physical database. You work toward the ideal incrementally.</P>
                </Section>

                <Section title="9. What Actually Breaks in Production">
                    <Table
                        headers={['Failure Mode', 'Cause', 'Fix']}
                        rows={[
                            ['Cascading timeout',    'Slow downstream service',          'Circuit breaker + timeout config'],
                            ['Duplicate processing', 'Retry without idempotency',        'Idempotency keys'],
                            ['Kafka lag buildup',    'Slow consumer / DB query',         'Optimise query, scale consumers'],
                            ['Memory leak',          'Unclosed connections / streams',   'Connection pool limits, heap monitoring'],
                            ['Config drift',         'Different env configs per service', 'Centralised config (Spring Cloud Config)'],
                            ['Silent data loss',     'Kafka message dropped on error',   'Dead letter queue + alerting'],
                        ]}
                    />
                </Section>

                <Section title="10. Lessons I'd Tell My Earlier Self">
                    <Ul items={[
                        <span><strong>Observability first.</strong> Before you write a line of business logic, set up logging, metrics, and tracing. You will need them.</span>,
                        <span><strong>Design for failure.</strong> Every network call will fail eventually. Handle it gracefully.</span>,
                        <span><strong>Keep services small but not micro.</strong> A service that does one thing is good. A service that does one endpoint is usually too small.</span>,
                        <span><strong>Async where possible.</strong> Synchronous chains of service calls are fragile. Kafka decouples and buffers.</span>,
                        <span><strong>Test your failure modes.</strong> Chaos engineering - deliberately killing services - reveals assumptions you didn't know you were making.</span>,
                    ]} />
                </Section>

                <div style={{ border: '1px solid #ccc', padding: 16, marginBottom: 24 }}>
                    <h2 style={{ marginTop: 0 }}>Conclusion</h2>
                    <P>Microservices are not inherently better than monoliths. They're a trade-off. The teams that succeed with them invest heavily in observability, operational discipline, and failure handling - not just in writing the services themselves.</P>
                    <p style={{ fontWeight: 'bold' }}>The architecture is the easy part. Operating it at 3am is the real job.</p>
                </div>

                <p style={{ fontSize: 12, color: '#888', borderTop: '1px solid #ccc', paddingTop: 12, fontStyle: 'italic' }}>
                    Based on personal experience. Specific implementation details have been generalised. Nothing here represents the views or systems of any employer.
                </p>

                <div style={{ marginTop: 16 }}>
                    <Link to="/learnings" style={{ color: '#00f' }}>← Back to Learnings</Link>
                </div>
            </div>
        </>
    );
}
