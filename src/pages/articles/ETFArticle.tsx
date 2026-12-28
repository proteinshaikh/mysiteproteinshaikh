import React, { JSX } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

/* ── helpers ─────────────────────────────────────────────── */
function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section style={{ marginBottom: 32 }}>
            <h2 style={{ borderBottom: '1px solid #ccc', paddingBottom: 4, marginBottom: 12 }}>{title}</h2>
            {children}
        </section>
    );
}

function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
    return (
        <div className="table-scroll" style={{ margin: '12px 0' }}>
            <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 14 }}>
                <thead>
                    <tr style={{ background: '#f3edf0' }}>
                        {headers.map(h => (
                            <th key={h} style={{ textAlign: 'left', padding: '6px 10px', border: '1px solid #ccc' }}>{h}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, i) => (
                        <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#f9f9f9' }}>
                            {row.map((cell, j) => (
                                <td key={j} style={{ padding: '6px 10px', border: '1px solid #ccc' }}>{cell}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function P({ children }: { children: React.ReactNode }) {
    return <p style={{ lineHeight: 1.8, marginBottom: 12 }}>{children}</p>;
}

function Ul({ items }: { items: React.ReactNode[] }) {
    return (
        <ul style={{ paddingLeft: 20, lineHeight: 2, marginBottom: 12 }}>
            {items.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
    );
}

function Callout({ children }: { children: React.ReactNode }) {
    return (
        <div style={{ background: '#f3edf0', borderRadius: 8, padding: '10px 16px', margin: '12px 0', fontSize: 14, lineHeight: 1.7 }}>
            {children}
        </div>
    );
}

function ChartCard({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
    return (
        <div style={{ border: '1px solid #ccc', padding: 16, margin: '16px 0' }}>
            <p style={{ fontWeight: 'bold', marginBottom: 2 }}>{title}</p>
            {subtitle && <p style={{ fontSize: 12, color: '#55665f', marginBottom: 12 }}>{subtitle}</p>}
            {children}
        </div>
    );
}

/* ── chart data ──────────────────────────────────────────── */
const compoundData = [
    { year: 'Year 0',  invested: 0,      portfolio: 0 },
    { year: 'Year 5',  invested: 30000,  portfolio: 36700 },
    { year: 'Year 10', invested: 60000,  portfolio: 91500 },
    { year: 'Year 15', invested: 90000,  portfolio: 173000 },
    { year: 'Year 20', invested: 120000, portfolio: 294500 },
    { year: 'Year 25', invested: 150000, portfolio: 475000 },
    { year: 'Year 30', invested: 180000, portfolio: 745000 },
];

const terData = [
    { name: 'VOO',  ter: 0.03, fill: '#004f46' },
    { name: 'VUAA', ter: 0.07, fill: '#fcb315' },
    { name: 'CSPX', ter: 0.07, fill: '#c0a9b3' },
    { name: 'VWRA', ter: 0.19, fill: '#a62c37' },
];

const vwraAllocation = [
    { name: 'United States', value: 63, color: '#004f46' },
    { name: 'Japan',         value: 6,  color: '#fcb315' },
    { name: 'UK',            value: 4,  color: '#c0a9b3' },
    { name: 'China',         value: 3,  color: '#a62c37' },
    { name: 'France',        value: 3,  color: '#6f9a94' },
    { name: 'Other',         value: 21, color: '#d1d5db' },
];

const withholdingData = [
    { label: 'Ireland-domiciled (treaty)', rate: 15, fill: '#004f46' },
    { label: 'Non-treaty investors',       rate: 30, fill: '#a62c37' },
];

const dollarCostData = [
    { month: 'Jan', price: 100, units: 5.0  },
    { month: 'Feb', price: 80,  units: 6.25 },
    { month: 'Mar', price: 90,  units: 5.56 },
    { month: 'Apr', price: 70,  units: 7.14 },
    { month: 'May', price: 110, units: 4.55 },
    { month: 'Jun', price: 120, units: 4.17 },
];

const formatUSD = (v: number) => v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `$${v}`;

/* ── main ────────────────────────────────────────────────── */
export default function ETFArticle(): JSX.Element {
    return (
        <>
            <Helmet><title>ETF Investing: A Beginner's Guide · Zeeshan Shaikh</title></Helmet>

            <div className="page">

                <Link to="/learnings" style={{ color: 'var(--link)', fontSize: 14 }}>← Back to Writings</Link>

                <div style={{ margin: '16px 0 4px' }}>
                    <span style={{ fontSize: 12, background: '#a62c37', color: '#fff', padding: '2px 8px', marginRight: 8 }}>Investing</span>
                    <span style={{ fontSize: 12, color: '#55665f' }}>15 min read</span>
                </div>

                <h1 style={{ lineHeight: 1.1, marginBottom: 8 }}>
                    ETF Investing: A Beginner's Guide to Building Wealth Through the Stock Market
                </h1>
                <p style={{ color: '#555', marginBottom: 16 }}>
                    Understanding index funds, S&P 500, global diversification, Ireland-domiciled ETFs and the power of long-term investing.
                </p>

                {/* Author */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24, borderBottom: '1px solid #ccc', paddingBottom: 16 }}>
                    <img
                        src={`${process.env.PUBLIC_URL}/portrait.jpg`}
                        alt="Zeeshan Shaikh"
                        style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <div>
                        <p style={{ margin: 0, fontWeight: 'bold', fontSize: 14 }}>Zeeshan Shaikh</p>
                        <p style={{ margin: 0, fontSize: 12, color: '#55665f' }}>curious</p>
                    </div>
                </div>

                <Section title="Introduction: Why I Started Looking at ETFs">
                    <P>For a long time, investing in the stock market seemed complicated - thousands of companies, different exchanges, endless opinions. But the more I learned, the more I realised building wealth doesn't require picking individual stocks.</P>
                    <P>One concept that changed everything for me was <strong>Exchange-Traded Funds (ETFs)</strong> - a single investment that holds hundreds or thousands of companies at once.</P>
                    <Callout>My philosophy: invest regularly, keep costs low, diversify globally, and let compounding do its work.</Callout>
                </Section>

                <Section title="1. What Exactly Is an ETF?">
                    <P>An ETF is a fund that trades on a stock exchange like a regular share. Think of it as a basket of investments.</P>
                    <Ul items={[
                        <span>Buying Apple stock = owning a slice of Apple.</span>,
                        <span>Buying an S&P 500 ETF = owning exposure to ~500 leading US companies.</span>,
                        <span>Buying a global ETF = owning exposure to companies across the entire world.</span>,
                    ]} />
                    <P>One purchase. Instant diversification. That's the power.</P>
                </Section>

                <Section title="2. Understanding Index Funds and Passive Investing">
                    <P>John Bogle, founder of Vanguard, believed most investors are better served by low-cost index funds than by trying to beat the market. Some popular indices:</P>
                    <Ul items={[
                        <span><strong>S&P 500:</strong> ~500 leading US companies.</span>,
                        <span><strong>NASDAQ-100:</strong> 100 largest non-financial Nasdaq companies.</span>,
                        <span><strong>MSCI World:</strong> Large/mid-cap companies across developed markets.</span>,
                        <span><strong>FTSE All-World:</strong> Developed + emerging markets globally.</span>,
                    ]} />
                </Section>

                <Section title="3. Understanding the S&P 500">
                    <P>The S&P 500 is the world's most watched index - ~500 leading US companies including Apple, Microsoft, NVIDIA, Amazon, Alphabet, Meta and JPMorgan Chase.</P>
                    <Table
                        headers={['ETF', 'Domicile', 'Structure']}
                        rows={[
                            ['VOO',  'United States', 'Distributing'],
                            ['SPY',  'United States', 'Distributing'],
                            ['IVV',  'United States', 'Distributing'],
                            ['CSPX', 'Ireland',       'Accumulating'],
                            ['VUAA', 'Ireland',       'Accumulating'],
                            ['VUSD', 'Ireland',       'Distributing'],
                        ]}
                    />
                </Section>

                <Section title="4. US-Domiciled vs Ireland-Domiciled ETFs">
                    <P>For international investors, where an ETF is registered matters - it affects taxes, estate planning and regulatory protections.</P>
                    <Callout>Ireland has a tax treaty with the US allowing qualifying Irish funds to receive US dividends at 15% withholding tax - vs 30% for non-treaty investors.</Callout>

                    <ChartCard title="Dividend Withholding Tax Rate" subtitle="Ireland-domiciled ETFs benefit from the US-Ireland tax treaty">
                        <ResponsiveContainer width="100%" height={200}>
                            <BarChart data={withholdingData} barSize={60}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                                <YAxis tickFormatter={v => `${v}%`} tick={{ fontSize: 11 }} domain={[0, 35]} />
                                <Tooltip formatter={(v) => `${Number(v)}%`} />
                                <Bar dataKey="rate" radius={[4, 4, 0, 0]}>
                                    {withholdingData.map((d, i) => <Cell key={i} fill={d.fill} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </Section>

                <Section title="5. Accumulating vs Distributing ETFs">
                    <P><strong>Accumulating (Acc):</strong> Dividends are reinvested automatically - value grows internally. Examples: VWRA, CSPX, VUAA.</P>
                    <P><strong>Distributing (Dist):</strong> Dividends are paid out periodically. Examples: VOO, VUSD, VWRD.</P>
                    <P>For long-term wealth building, accumulating ETFs are convenient - no manual reinvestment needed. But accumulating ≠ tax-free. Tax treatment depends on your residency.</P>
                </Section>

                <Section title="6. VWRA: Investing in the Entire World">
                    <P>VWRA (Vanguard FTSE All-World UCITS ETF, Ireland) gives you exposure to thousands of companies across developed and emerging markets. You don't have to predict which country wins the next 30 years.</P>

                    <ChartCard title="VWRA Approximate Geographic Allocation" subtitle="US dominates but you get global exposure">
                        <ResponsiveContainer width="100%" height={260}>
                            <PieChart>
                                <Pie data={vwraAllocation} dataKey="value" nameKey="name"
                                    cx="50%" cy="50%" outerRadius={90} innerRadius={50} paddingAngle={3}>
                                    {vwraAllocation.map((d, i) => <Cell key={i} fill={d.color} />)}
                                </Pie>
                                <Tooltip formatter={(v) => `${Number(v)}%`} />
                                <Legend formatter={(name) => <span style={{ color: "var(--ink)" }}>{name}</span>} iconType="circle" iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </Section>

                <Section title="7. VWRA vs CSPX">
                    <Table
                        headers={['Parameter', 'VWRA', 'CSPX']}
                        rows={[
                            ['Provider',         'Vanguard',       'iShares'],
                            ['Index',            'FTSE All-World', 'S&P 500'],
                            ['Domicile',         'Ireland',        'Ireland'],
                            ['Exposure',         'Global',         'US only'],
                            ['Emerging markets', 'Yes',            'No'],
                            ['Accumulating',     'Yes',            'Yes'],
                            ['Holdings',         'Thousands',      '~500'],
                        ]}
                    />
                    <P>Neither is automatically better. The US has delivered impressive historical returns, but past performance doesn't guarantee the future. Global diversification removes the need to predict which country leads next.</P>
                </Section>

                <Section title="8. Understanding Expense Ratios">
                    <P>Every ETF charges an annual Total Expense Ratio (TER). Small differences compound significantly over decades.</P>

                    <ChartCard title="ETF Expense Ratios (TER)" subtitle="Lower is better - costs compound just like returns do">
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={terData} barSize={50}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                                <YAxis tickFormatter={v => `${v}%`} tick={{ fontSize: 11 }} domain={[0, 0.25]} />
                                <Tooltip formatter={(v) => `${Number(v)}%`} />
                                <Bar dataKey="ter" radius={[4, 4, 0, 0]}>
                                    {terData.map((d, i) => <Cell key={i} fill={d.fill} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartCard>

                    <P>On a $100,000 portfolio: 0.03% = ~$30/year vs 0.20% = ~$200/year. Over 30 years, that gap is thousands of dollars.</P>
                </Section>

                <Section title="9. How Compounding Builds Wealth">
                    <P>Compounding is earning returns on your returns. Invest $500/month at an assumed 8% annual return and watch what happens:</P>

                    <ChartCard title="$500/month at 8% Annual Return" subtitle="Hypothetical illustration - real markets fluctuate">
                        <ResponsiveContainer width="100%" height={280}>
                            <AreaChart data={compoundData}>
                                <defs>
                                    <linearGradient id="portfolioGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%"  stopColor="#004f46" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#004f46" stopOpacity={0.02} />
                                    </linearGradient>
                                    <linearGradient id="investedGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%"  stopColor="#a62c37" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#a62c37" stopOpacity={0.02} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                                <YAxis tickFormatter={formatUSD} tick={{ fontSize: 11 }} />
                                <Tooltip formatter={(v) => formatUSD(Number(v))} />
                                <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                                <Area type="monotone" dataKey="invested"  name="Total Invested"  stroke="#a62c37" fill="url(#investedGrad)"  strokeWidth={2} />
                                <Area type="monotone" dataKey="portfolio" name="Portfolio Value" stroke="#004f46" fill="url(#portfolioGrad)" strokeWidth={2.5} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </ChartCard>

                    <Callout>Total invested over 30 years: $180,000. Portfolio value: ~$745,000. The gap between the two lines is pure compounding. Time in the market beats timing the market.</Callout>
                </Section>

                <Section title="10. Dollar-Cost Averaging in Action">
                    <P>Investing a fixed amount every month means you buy more units when prices are low and fewer when prices are high - naturally averaging your cost over time.</P>

                    <ChartCard title="Dollar-Cost Averaging - $500/month" subtitle="Lower prices = more units purchased automatically">
                        <ResponsiveContainer width="100%" height={240}>
                            <BarChart data={dollarCostData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                                <YAxis yAxisId="left"  tickFormatter={v => `$${v}`} tick={{ fontSize: 11 }} />
                                <YAxis yAxisId="right" orientation="right" tickFormatter={v => `${v} u`} tick={{ fontSize: 11 }} />
                                <Tooltip />
                                <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                                <Bar yAxisId="left"  dataKey="price" name="ETF Price ($)" fill="#004f46" radius={[4,4,0,0]} />
                                <Bar yAxisId="right" dataKey="units" name="Units Bought"  fill="#a62c37" radius={[4,4,0,0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </Section>

                <Section title="11. How to Invest from Outside the United States">
                    <P>You don't need to live in the US to invest in its market. Platforms like Interactive Brokers (IBKR) give access to NYSE, NASDAQ, LSE and European exchanges. International investors can buy VWRA or CSPX through the London Stock Exchange.</P>
                    <P>Always verify the fund's ISIN, exchange and share class before purchasing - tickers and currencies differ by exchange.</P>
                </Section>

                <Section title="12. What About Dividends and Passive Income?">
                    <P>Most broad-market ETFs don't pay monthly dividends. Accumulating ETFs reinvest internally; distributing ones pay quarterly or semi-annually.</P>
                    <P>On a $200,000 portfolio with a 2% yield: ~$4,000/year (~$333/month) gross. Not guaranteed - yields fluctuate and taxes apply.</P>
                </Section>

                <Section title="13. Important Risks">
                    <Ul items={[
                        <span><strong>Market risk:</strong> Investments can and do fall.</span>,
                        <span><strong>Concentration risk:</strong> S&P 500 ETFs are still one-country concentrated.</span>,
                        <span><strong>Currency risk:</strong> Exchange rate moves affect returns.</span>,
                        <span><strong>Geopolitical risk:</strong> Wars, trade restrictions, political instability.</span>,
                        <span><strong>Behavioural risk:</strong> Panic-selling during crashes is the biggest wealth destroyer.</span>,
                    ]} />
                </Section>

                <Section title="14. Books That Changed How I Think">
                    <Ul items={[
                        <span><strong>John C. Bogle</strong> - The Little Book of Common Sense Investing</span>,
                        <span><strong>JL Collins</strong> - The Simple Path to Wealth</span>,
                        <span><strong>Bogleheads</strong> - <a href="https://bogleheads.org" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--link)' }}>bogleheads.org</a></span>,
                    ]} />
                </Section>

                <div style={{ border: '1px solid #ccc', padding: 16, marginBottom: 24 }}>
                    <h2 style={{ marginTop: 0 }}>Conclusion: Keep It Simple and Think Long Term</h2>
                    <P>The more I learn about investing, the more I appreciate simplicity. A well-diversified, low-cost ETF portfolio lets ordinary people own thousands of businesses around the world.</P>
                    <p style={{ fontWeight: 'bold' }}>The objective isn't to get rich overnight. It's to build wealth patiently over decades.</p>
                </div>

                <p style={{ fontSize: 12, color: '#55665f', borderTop: '1px solid #ccc', paddingTop: 12, fontStyle: 'italic' }}>
                    Disclaimer: This article represents personal learning and educational observations, not financial advice or a recommendation to buy or sell any security. ETF structures, fees, tax treatment and regulations can change. Always research individual funds and consider your own tax residency and financial circumstances before investing.
                </p>

                <div style={{ marginTop: 16 }}>
                    <Link to="/learnings" style={{ color: 'var(--link)' }}>← Back to Writings</Link>
                </div>
            </div>
        </>
    );
}
