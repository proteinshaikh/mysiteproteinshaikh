import React, { JSX } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import {
    LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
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
    return <div style={{ borderLeft: '4px solid #10b981', background: '#f0fdf4', padding: '10px 16px', margin: '12px 0', fontSize: 14, lineHeight: 1.7 }}>{children}</div>;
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

const berkshireData = [
    { year: '1965', berkshire: 100,   sp500: 100   },
    { year: '1975', berkshire: 1700,  sp500: 180   },
    { year: '1985', berkshire: 28000, sp500: 520   },
    { year: '1995', berkshire: 220000,sp500: 1800  },
    { year: '2005', berkshire: 580000,sp500: 2900  },
    { year: '2015', berkshire: 1200000,sp500: 5800 },
    { year: '2023', berkshire: 4300000,sp500: 9800 },
];

const moatData = [
    { company: 'Coca-Cola',   roic: 28, moat: 'Brand' },
    { company: 'Apple',       roic: 55, moat: 'Ecosystem' },
    { company: 'Amex',        roic: 22, moat: 'Network' },
    { company: 'BNSF Railway',roic: 12, moat: 'Infrastructure' },
    { company: 'See\'s Candy',roic: 60, moat: 'Brand/Habit' },
];

const marginOfSafetyData = [
    { scenario: 'Intrinsic Value', value: 100 },
    { scenario: 'Buy at 70%',      value: 70  },
    { scenario: 'Buy at 50%',      value: 50  },
];

const patientData = [
    { year: 'Year 1',  impatient: 10000, patient: 10000 },
    { year: 'Year 5',  impatient: 9200,  patient: 14700 },
    { year: 'Year 10', impatient: 8500,  patient: 21600 },
    { year: 'Year 15', impatient: 7800,  patient: 31700 },
    { year: 'Year 20', impatient: 7200,  patient: 46600 },
    { year: 'Year 25', impatient: 6500,  patient: 68500 },
    { year: 'Year 30', impatient: 6000,  patient: 100600 },
];

export default function BuffettArticle(): JSX.Element {
    return (
        <>
            <Helmet><title>Warren Buffett's Mental Models · Zeeshan Shaikh</title></Helmet>
            <div className="page">
                <Link to="/learnings" style={{ color: '#00f', fontSize: 14 }}>← Back to Learnings</Link>

                <div style={{ margin: '16px 0 4px' }}>
                    <span style={{ fontSize: 12, background: '#dcfce7', color: '#166534', padding: '2px 8px', marginRight: 8 }}>Investing</span>
                    <span style={{ fontSize: 12, color: '#888' }}>13 min read</span>
                </div>

                <h1 style={{ fontSize: 24, lineHeight: 1.3, marginBottom: 8 }}>
                    Warren Buffett's Mental Models - What I Actually Apply
                </h1>
                <p style={{ color: '#555', marginBottom: 16 }}>
                    Not a summary of his letters. A personal account of which ideas from Buffett changed how I think about businesses, patience and risk.
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24, borderBottom: '1px solid #ccc', paddingBottom: 16 }}>
                    <img src={`${process.env.PUBLIC_URL}/fit.jpeg`} alt="Zeeshan Shaikh" className="bw"
                        style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                        <p style={{ margin: 0, fontWeight: 'bold', fontSize: 14 }}>Zeeshan Shaikh</p>
                        <p style={{ margin: 0, fontSize: 12, color: '#888' }}>Developer · Lifter · Investor</p>
                    </div>
                </div>

                <Section title="Why Buffett">
                    <P>I came to Buffett the way most people do - through the numbers. The compounding record is extraordinary. $10,000 invested in Berkshire Hathaway in 1965 would be worth tens of millions today. The S&P 500 over the same period returned roughly 100x. Berkshire returned over 40,000x.</P>
                    <P>But the numbers aren't what changed how I think. It was the reasoning behind them. Buffett's annual letters are the best free business education available. I've read them all.</P>

                    <ChartCard title="Berkshire vs S&P 500 - Indexed to 100 (1965)" subtitle="Hypothetical illustration of long-term compounding difference">
                        <ResponsiveContainer width="100%" height={260}>
                            <LineChart data={berkshireData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                                <YAxis tickFormatter={v => v >= 1000000 ? `${v/1000000}M` : v >= 1000 ? `${v/1000}k` : `${v}`} tick={{ fontSize: 10 }} />
                                <Tooltip formatter={(v) => Number(v).toLocaleString()} />
                                <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                                <Line type="monotone" dataKey="berkshire" name="Berkshire" stroke="#10b981" strokeWidth={2.5} dot={false} />
                                <Line type="monotone" dataKey="sp500"     name="S&P 500"   stroke="#1d4ed8" strokeWidth={2}   dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </Section>

                <Section title="1. Price Is What You Pay, Value Is What You Get">
                    <P>This is the foundation of everything. A stock is not a ticker symbol - it's a fractional ownership of a real business. The question is never "is this a good company?" The question is "is this a good company at this price?"</P>
                    <P>I used to look at a stock going up and think it was a good investment. Now I think about what the business earns, what it will likely earn in 10 years, and what I'm paying for that stream of earnings today.</P>
                    <Callout>"It's far better to buy a wonderful company at a fair price than a fair company at a wonderful price." - Warren Buffett</Callout>
                </Section>

                <Section title="2. The Economic Moat">
                    <P>A moat is a durable competitive advantage - something that protects a business from competition over time. Without a moat, profits attract competitors, who erode those profits until they're average.</P>
                    <P>Types of moats Buffett looks for:</P>
                    <Ul items={[
                        <span><strong>Brand:</strong> Coca-Cola, See's Candy. People pay more for the name.</span>,
                        <span><strong>Network effects:</strong> American Express. More users = more valuable to each user.</span>,
                        <span><strong>Switching costs:</strong> Once a business uses your software, switching is painful and expensive.</span>,
                        <span><strong>Cost advantage:</strong> BNSF Railway. You can't build a competing railroad.</span>,
                        <span><strong>Intangibles:</strong> Patents, licences, regulatory approvals.</span>,
                    ]} />

                    <ChartCard title="Return on Invested Capital (ROIC) - Buffett Holdings" subtitle="High ROIC sustained over time is the fingerprint of a moat">
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={moatData} barSize={40}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="company" tick={{ fontSize: 10 }} />
                                <YAxis tickFormatter={v => `${v}%`} tick={{ fontSize: 11 }} />
                                <Tooltip formatter={(v) => `${v}%`} />
                                <Bar dataKey="roic" name="ROIC (%)" fill="#10b981" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </Section>

                <Section title="3. Margin of Safety">
                    <P>Even if you've correctly identified a great business, you can still overpay. The margin of safety is the gap between what you think a business is worth (intrinsic value) and what you pay for it.</P>
                    <P>If you estimate a business is worth $100/share and you buy at $70, you have a 30% margin of safety. If your estimate is wrong by 20%, you still haven't lost money. The margin of safety is your protection against being wrong.</P>
                    <ChartCard title="Margin of Safety - Buying Below Intrinsic Value" subtitle="The lower you buy relative to intrinsic value, the more protected you are">
                        <ResponsiveContainer width="100%" height={180}>
                            <BarChart data={marginOfSafetyData} barSize={60} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis type="number" domain={[0, 110]} tickFormatter={v => `$${v}`} tick={{ fontSize: 11 }} />
                                <YAxis type="category" dataKey="scenario" tick={{ fontSize: 11 }} width={100} />
                                <Tooltip formatter={(v) => `$${v}`} />
                                <Bar dataKey="value" name="Price Paid" fill="#10b981" radius={[0, 4, 4, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartCard>
                    <Callout>Buffett learned this from Benjamin Graham. It's the single most important concept in value investing. Never pay full price for anything.</Callout>
                </Section>

                <Section title="4. The Circle of Competence">
                    <P>Buffett only invests in businesses he understands. Not businesses that sound interesting. Not businesses in exciting industries. Businesses he can model - where he understands how they make money, what could go wrong, and what the competitive landscape looks like in 10 years.</P>
                    <P>This is why he famously avoided tech stocks for decades. Not because he thought they were bad businesses - he said he just didn't understand them well enough to be confident in a 10-year view.</P>
                    <P>I apply this directly. I don't invest in biotech. I don't invest in commodities. I invest in businesses I can understand - consumer brands, financial services, software with switching costs. The circle is small. That's fine.</P>
                </Section>

                <Section title="5. Mr. Market - The Most Useful Metaphor in Investing">
                    <P>Graham invented this. Imagine you own a business with a partner called Mr. Market. Every day, Mr. Market offers to buy your share or sell you his at a quoted price. Some days he's euphoric and quotes a high price. Some days he's depressed and quotes a low price.</P>
                    <P>You are never obligated to trade with him. You can ignore him entirely. His job is to serve you, not to guide you. When he's irrationally pessimistic, you buy. When he's irrationally optimistic, you sell or do nothing.</P>
                    <Callout>The stock market is a voting machine in the short run and a weighing machine in the long run. Mr. Market's daily mood is noise. The underlying business value is signal.</Callout>
                </Section>

                <Section title="6. Patience - The Actual Edge">
                    <P>Most investors underperform not because they pick bad stocks but because they trade too much. They buy, the stock goes sideways for 18 months, they sell and buy something "more exciting." Then the original stock doubles.</P>
                    <P>Buffett's holding period is "forever" for great businesses. He bought Coca-Cola in 1988 and still holds it. The compounding of a great business over decades is extraordinary.</P>

                    <ChartCard title="Patient vs Impatient Investor - $10,000 over 30 years" subtitle="Patient: 8% annual return, held. Impatient: 8% potential but 2% annual drag from trading costs and bad timing">
                        <ResponsiveContainer width="100%" height={260}>
                            <LineChart data={patientData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                                <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11 }} />
                                <Tooltip formatter={(v) => `$${Number(v).toLocaleString()}`} />
                                <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                                <Line type="monotone" dataKey="patient"   name="Patient investor"   stroke="#10b981" strokeWidth={2.5} dot={false} />
                                <Line type="monotone" dataKey="impatient" name="Impatient investor" stroke="#ef4444" strokeWidth={2}   dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </Section>

                <Section title="7. Management Quality">
                    <P>Buffett says he tries to invest in businesses so good that an idiot could run them - because eventually one will. But he also pays close attention to management integrity and capital allocation skill.</P>
                    <P>Capital allocation is the most important job of a CEO. What do they do with the profits? Reinvest at high returns? Buy back shares when cheap? Pay dividends? Make acquisitions? A CEO who allocates capital well compounds shareholder value. One who doesn't destroys it.</P>
                    <Ul items={[
                        <span>Does management own significant shares? Skin in the game matters.</span>,
                        <span>Do they communicate honestly, including about mistakes?</span>,
                        <span>Do they buy back shares when the stock is cheap, not just to offset dilution?</span>,
                        <span>Do they avoid empire-building acquisitions that destroy value?</span>,
                    ]} />
                </Section>

                <Section title="8. What I've Changed in My Own Portfolio">
                    <P>Reading Buffett changed my behaviour in concrete ways:</P>
                    <Ul items={[
                        <span>I stopped checking my portfolio daily. I review quarterly.</span>,
                        <span>I hold fewer positions with higher conviction rather than diversifying into mediocrity.</span>,
                        <span>I ask "would I be happy owning this if the market closed for 5 years?" before buying.</span>,
                        <span>I read annual reports, not analyst price targets.</span>,
                        <span>I think about what the business will look like in 10 years, not next quarter.</span>,
                    ]} />
                    <Callout>I'm not trying to be Buffett. I'm trying to think more clearly about businesses. The mental models are the point, not the specific stocks.</Callout>
                </Section>

                <div style={{ border: '1px solid #ccc', padding: 16, marginBottom: 24 }}>
                    <h2 style={{ marginTop: 0 }}>Conclusion</h2>
                    <P>Buffett's edge is not information. It's not a Bloomberg terminal or a team of analysts. It's a framework for thinking about businesses clearly, combined with the patience to act only when the odds are strongly in his favour.</P>
                    <p style={{ fontWeight: 'bold' }}>The mental models are available to everyone. The discipline to apply them is rare. That's the actual edge.</p>
                </div>

                <p style={{ fontSize: 12, color: '#888', borderTop: '1px solid #ccc', paddingTop: 12, fontStyle: 'italic' }}>
                    Disclaimer: This is personal opinion and educational content, not financial advice. Do your own research before making any investment decisions.
                </p>

                <div style={{ marginTop: 16 }}>
                    <Link to="/learnings" style={{ color: '#00f' }}>← Back to Learnings</Link>
                </div>
            </div>
        </>
    );
}
