import React, { JSX } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import {
    BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Legend, Cell,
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
    return <div style={{ borderLeft: '4px solid #ef4444', background: '#fff1f2', padding: '10px 16px', margin: '12px 0', fontSize: 14, lineHeight: 1.7 }}>{children}</div>;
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

const weightData = [
    { month: 'Jan', weight: 98 },
    { month: 'Feb', weight: 96 },
    { month: 'Mar', weight: 94 },
    { month: 'Apr', weight: 92 },
    { month: 'May', weight: 90 },
    { month: 'Jun', weight: 88 },
    { month: 'Jul', weight: 86 },
    { month: 'Aug', weight: 84 },
    { month: 'Sep', weight: 82 },
    { month: 'Oct', weight: 80 },
    { month: 'Nov', weight: 79 },
    { month: 'Dec', weight: 78 },
];

const macroData = [
    { name: 'Protein', grams: 180, cal: 720,  fill: '#1d4ed8' },
    { name: 'Carbs',   grams: 200, cal: 800,  fill: '#f59e0b' },
    { name: 'Fat',     grams: 65,  cal: 585,  fill: '#10b981' },
];

const tdeeData = [
    { activity: 'Sedentary',       multiplier: 1.2,  tdee: 2280 },
    { activity: 'Lightly active',  multiplier: 1.375, tdee: 2613 },
    { activity: 'Moderately active', multiplier: 1.55, tdee: 2945 },
    { activity: 'Very active',     multiplier: 1.725, tdee: 3278 },
];

const liftData = [
    { month: 'Month 1', squat: 60,  bench: 50,  deadlift: 80  },
    { month: 'Month 3', squat: 80,  bench: 65,  deadlift: 100 },
    { month: 'Month 6', squat: 100, bench: 80,  deadlift: 130 },
    { month: 'Month 9', squat: 120, bench: 95,  deadlift: 155 },
    { month: 'Month 12',squat: 140, bench: 110, deadlift: 180 },
];

export default function CalorieArticle(): JSX.Element {
    return (
        <>
            <Helmet><title>How I Lost 20kg · Zeeshan Shaikh</title></Helmet>
            <div className="page">
                <Link to="/learnings" style={{ color: '#00f', fontSize: 14 }}>← Back to Learnings</Link>

                <div style={{ margin: '16px 0 4px' }}>
                    <span style={{ fontSize: 12, background: '#ffe4e6', color: '#be123c', padding: '2px 8px', marginRight: 8 }}>Fitness</span>
                    <span style={{ fontSize: 12, color: '#888' }}>12 min read</span>
                </div>

                <h1 style={{ fontSize: 24, lineHeight: 1.3, marginBottom: 8 }}>
                    How I Lost 20kg - The Science Behind Calorie Deficit
                </h1>
                <p style={{ color: '#555', marginBottom: 16 }}>
                    No fad diets. No magic. Just understanding how energy balance actually works, tracking food honestly, and lifting heavy things consistently.
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24, borderBottom: '1px solid #ccc', paddingBottom: 16 }}>
                    <img src={`${process.env.PUBLIC_URL}/fit.jpeg`} alt="Zeeshan Shaikh" className="bw"
                        style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                        <p style={{ margin: 0, fontWeight: 'bold', fontSize: 14 }}>Zeeshan Shaikh</p>
                        <p style={{ margin: 0, fontSize: 12, color: '#888' }}>Developer · Lifter · Investor</p>
                    </div>
                </div>

                <Section title="Where It Started">
                    <P>A few years ago I was 98kg. I wasn't obese by clinical standards but I was overweight, tired, and had no idea why. I tried eating less for a week, felt miserable, gave up. I tried cutting carbs, lost 2kg, then gained it back. Nothing stuck.</P>
                    <P>The problem wasn't willpower. The problem was I didn't understand the mechanism. Once I understood the actual science - energy balance - everything became simple. Not easy, but simple.</P>
                    <Callout>The single most important insight: body weight is determined by the difference between calories consumed and calories burned. Everything else is detail.</Callout>
                </Section>

                <Section title="1. The Physics of Fat Loss">
                    <P>Fat tissue is stored energy. One kilogram of body fat contains roughly 7,700 kcal of stored energy. To lose 1kg of fat, you need to create a cumulative deficit of ~7,700 kcal.</P>
                    <P>That means a daily deficit of 500 kcal leads to roughly 0.5kg of fat loss per week. This is not a diet tip - it's thermodynamics.</P>
                    <Ul items={[
                        <span><strong>Calories in:</strong> everything you eat and drink.</span>,
                        <span><strong>Calories out:</strong> your basal metabolic rate + activity + thermic effect of food.</span>,
                        <span><strong>Deficit:</strong> calories in minus calories out, when negative.</span>,
                    ]} />
                </Section>

                <Section title="2. My Weight Loss Over 12 Months">
                    <P>I went from 98kg to 78kg over roughly 12 months - an average deficit of about 500 kcal/day. I didn't crash diet. I didn't skip meals. I just tracked and stayed consistent.</P>
                    <ChartCard title="Weight Loss Journey (kg)" subtitle="Consistent 500 kcal/day deficit over 12 months">
                        <ResponsiveContainer width="100%" height={260}>
                            <LineChart data={weightData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                                <YAxis domain={[75, 100]} tickFormatter={v => `${v}kg`} tick={{ fontSize: 11 }} />
                                <Tooltip formatter={(v) => `${v}kg`} />
                                <Line type="monotone" dataKey="weight" name="Weight (kg)" stroke="#ef4444" strokeWidth={2.5} dot={{ r: 3 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </Section>

                <Section title="3. Calculating Your TDEE">
                    <P>TDEE - Total Daily Energy Expenditure - is how many calories your body burns in a day. It's calculated from your Basal Metabolic Rate (BMR) multiplied by an activity factor.</P>
                    <P>My BMR at 98kg was roughly 1,900 kcal. As a moderately active person, my TDEE was ~2,945 kcal. I ate ~2,400 kcal/day - a ~500 kcal deficit.</P>
                    <ChartCard title="TDEE by Activity Level" subtitle="Based on a BMR of ~1,900 kcal (90kg male)">
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={tdeeData} barSize={40}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="activity" tick={{ fontSize: 10 }} />
                                <YAxis tickFormatter={v => `${v}`} tick={{ fontSize: 11 }} domain={[0, 3500]} />
                                <Tooltip formatter={(v) => `${v} kcal`} />
                                <Bar dataKey="tdee" name="TDEE (kcal)" fill="#1d4ed8" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </Section>

                <Section title="4. Macros - What I Actually Ate">
                    <P>I didn't follow a specific diet. I tracked macros using an app (MyFitnessPal). My daily targets at ~2,100 kcal during active fat loss:</P>
                    <ChartCard title="Daily Macro Split (2,100 kcal target)" subtitle="High protein to preserve muscle during deficit">
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={macroData} barSize={50}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                                <YAxis tickFormatter={v => `${v} kcal`} tick={{ fontSize: 11 }} />
                                <Tooltip formatter={(v, name) => name === 'cal' ? `${v} kcal` : `${v}g`} />
                                <Bar dataKey="cal" name="Calories" radius={[4, 4, 0, 0]}>
                                    {macroData.map((d, i) => <Cell key={i} fill={d.fill} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartCard>
                    <Ul items={[
                        <span><strong>Protein (180g):</strong> Preserves muscle mass during a deficit. Chicken, eggs, Greek yoghurt, whey.</span>,
                        <span><strong>Carbs (200g):</strong> Fuel for training. Rice, oats, fruit.</span>,
                        <span><strong>Fat (65g):</strong> Hormones, satiety. Olive oil, nuts, eggs.</span>,
                    ]} />
                </Section>

                <Section title="5. Why Protein Is Non-Negotiable">
                    <P>When you eat in a calorie deficit, your body can break down both fat and muscle for energy. High protein intake signals the body to preserve muscle. This is why crash diets make you look "skinny fat" - you lose muscle along with fat.</P>
                    <P>I aimed for 2g of protein per kg of bodyweight. At 90kg that's 180g/day. It sounds like a lot. It becomes normal quickly.</P>
                    <Callout>Protein also has the highest thermic effect of food - your body burns ~25–30% of protein calories just digesting it. It keeps you full longer too.</Callout>
                </Section>

                <Section title="6. Powerlifting - Why I Started Lifting Heavy">
                    <P>I started lifting about 3 months into my fat loss. Not to burn calories - cardio is inefficient for fat loss compared to diet. I lifted to preserve and build muscle, which raises your BMR and makes the body look better at any weight.</P>
                    <P>I focused on the three compound lifts: squat, bench press, deadlift. Progressive overload - adding weight or reps each week - is the only thing that matters.</P>
                    <ChartCard title="Strength Progress Over 12 Months (kg)" subtitle="Progressive overload - consistent small increases every week">
                        <ResponsiveContainer width="100%" height={260}>
                            <LineChart data={liftData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                                <YAxis tickFormatter={v => `${v}kg`} tick={{ fontSize: 11 }} />
                                <Tooltip formatter={(v) => `${v}kg`} />
                                <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                                <Line type="monotone" dataKey="squat"    name="Squat"    stroke="#1d4ed8" strokeWidth={2} dot={{ r: 3 }} />
                                <Line type="monotone" dataKey="bench"    name="Bench"    stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} />
                                <Line type="monotone" dataKey="deadlift" name="Deadlift" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </Section>

                <Section title="7. What I Ate - Practical Food Choices">
                    <P>I didn't eat diet food. I ate normal food in measured quantities. The key was learning the calorie density of common foods.</P>
                    <Ul items={[
                        <span><strong>High volume, low calorie:</strong> Vegetables, salad, fruit, Greek yoghurt, egg whites.</span>,
                        <span><strong>Moderate:</strong> Rice, oats, whole eggs, chicken breast, fish.</span>,
                        <span><strong>Eat less of:</strong> Oils, nuts, cheese, bread, processed snacks - calorie dense, easy to overeat.</span>,
                        <span><strong>Alcohol:</strong> 7 kcal/gram. Empty calories with no satiety. I cut it almost entirely.</span>,
                    ]} />
                    <Callout>I didn't ban any food. I just tracked everything. Awareness alone changes behaviour.</Callout>
                </Section>

                <Section title="8. Common Mistakes I Made Early On">
                    <Ul items={[
                        <span><strong>Not tracking cooking oil:</strong> A tablespoon of olive oil is 120 kcal. Easy to add 400 kcal without noticing.</span>,
                        <span><strong>Eating back exercise calories:</strong> Fitness trackers overestimate burn. I ignored them.</span>,
                        <span><strong>Weighing myself daily and panicking:</strong> Weight fluctuates 1–2kg daily from water, food, salt. I switched to weekly averages.</span>,
                        <span><strong>Too aggressive a deficit:</strong> 1,000 kcal/day deficit made me miserable and killed my lifts. 500 kcal is sustainable.</span>,
                    ]} />
                </Section>

                <Section title="9. The Mental Side">
                    <P>The hardest part isn't the diet. It's the consistency over months. There will be weeks where the scale doesn't move. There will be social events, travel, stress. The people who succeed are the ones who don't quit when progress stalls.</P>
                    <P>I treated it like a software project. Define the goal, measure the inputs, adjust when the output drifts. No emotion. Just data.</P>
                    <Callout>You don't need motivation. You need a system. Motivation is unreliable. A system runs even when you don't feel like it.</Callout>
                </Section>

                <Section title="10. Maintenance - Keeping It Off">
                    <P>Losing weight is the easy part. Keeping it off requires building habits that become automatic. I now eat intuitively most of the time because years of tracking taught me portion sizes. I still lift 4x/week. I still weigh myself weekly.</P>
                    <P>The goal was never to be on a diet forever. The goal was to understand my body well enough that I don't need to think about it constantly.</P>
                </Section>

                <div style={{ border: '1px solid #ccc', padding: 16, marginBottom: 24 }}>
                    <h2 style={{ marginTop: 0 }}>Conclusion</h2>
                    <P>Fat loss is simple: eat less than you burn, eat enough protein, lift weights. The science is settled. The hard part is doing it consistently for long enough.</P>
                    <p style={{ fontWeight: 'bold' }}>Understand the mechanism. Trust the process. The results follow.</p>
                </div>

                <p style={{ fontSize: 12, color: '#888', borderTop: '1px solid #ccc', paddingTop: 12, fontStyle: 'italic' }}>
                    Disclaimer: This is personal experience, not medical advice. Consult a doctor or registered dietitian before making significant changes to your diet or exercise routine.
                </p>

                <div style={{ marginTop: 16 }}>
                    <Link to="/learnings" style={{ color: '#00f' }}>← Back to Learnings</Link>
                </div>
            </div>
        </>
    );
}
