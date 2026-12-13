import React, { JSX } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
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
    return <div style={{ borderLeft: '4px solid #f59e0b', background: '#fffbeb', padding: '10px 16px', margin: '12px 0', fontSize: 14, lineHeight: 1.7 }}>{children}</div>;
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
function Code({ children }: { children: string }) {
    return (
        <pre style={{ background: '#f4f4f4', border: '1px solid #ddd', padding: '12px 16px', overflowX: 'auto', fontSize: 13, lineHeight: 1.6, marginBottom: 12 }}>
            <code>{children}</code>
        </pre>
    );
}

const startupPhaseData = [
    { phase: 'JVM init',         ms: 120 },
    { phase: 'Spring context',   ms: 380 },
    { phase: 'Bean creation',    ms: 210 },
    { phase: 'Auto-config',      ms: 160 },
    { phase: 'Web server start', ms: 85  },
];

const beanScopeData = [
    { scope: 'Singleton',   instances: 1,    useCase: 'Services, Repos' },
    { scope: 'Prototype',   instances: 999,  useCase: 'Stateful objects' },
    { scope: 'Request',     instances: 500,  useCase: 'Web request data' },
    { scope: 'Session',     instances: 200,  useCase: 'User session data' },
];

const autoConfigData = [
    { name: 'DataSource',      triggered: 1, condition: '@ConditionalOnClass(DataSource)' },
    { name: 'JPA',             triggered: 1, condition: '@ConditionalOnBean(DataSource)' },
    { name: 'Web MVC',         triggered: 1, condition: '@ConditionalOnWebApplication' },
    { name: 'Security',        triggered: 0, condition: 'spring-security not on classpath' },
    { name: 'Kafka',           triggered: 1, condition: '@ConditionalOnClass(KafkaTemplate)' },
    { name: 'Actuator',        triggered: 1, condition: 'spring-boot-actuator present' },
];

export default function SpringBootArticle(): JSX.Element {
    return (
        <>
            <Helmet><title>Spring Boot Internals · Zeeshan Shaikh</title></Helmet>
            <div className="page">
                <Link to="/learnings" style={{ color: '#00f', fontSize: 14 }}>← Back to Learnings</Link>

                <div style={{ margin: '16px 0 4px' }}>
                    <span style={{ fontSize: 12, background: '#fef9c3', color: '#854d0e', padding: '2px 8px', marginRight: 8 }}>Engineering</span>
                    <span style={{ fontSize: 12, color: '#888' }}>16 min read</span>
                </div>

                <h1 style={{ fontSize: 24, lineHeight: 1.3, marginBottom: 8 }}>
                    Spring Boot Internals - What Happens When You Hit Run
                </h1>
                <p style={{ color: '#555', marginBottom: 16 }}>
                    A deep dive into auto-configuration, the application context, bean lifecycle and how Spring Boot actually wires everything together under the hood.
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24, borderBottom: '1px solid #ccc', paddingBottom: 16 }}>
                    <img src={`${process.env.PUBLIC_URL}/fit.jpeg`} alt="Zeeshan Shaikh" className="bw"
                        style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                        <p style={{ margin: 0, fontWeight: 'bold', fontSize: 14 }}>Zeeshan Shaikh</p>
                        <p style={{ margin: 0, fontSize: 12, color: '#888' }}>Developer · Lifter · Investor</p>
                    </div>
                </div>

                <Section title="Why This Matters">
                    <P>Most Spring Boot developers can build a REST API. Fewer understand what happens between typing <code>mvn spring-boot:run</code> and the first request being served. That gap matters when things go wrong - slow startup, bean conflicts, auto-configuration surprises, memory issues.</P>
                    <P>I've been writing Spring Boot since 2016. Understanding the internals has saved me hours of debugging and helped me write better, more intentional code.</P>
                    <Callout>Spring Boot is not magic. It's a very well-designed set of conventions and conditional configurations. Once you see the mechanism, the "magic" becomes predictable.</Callout>
                </Section>

                <Section title="1. The Entry Point - main()">
                    <P>Every Spring Boot application starts with a single line:</P>
                    <Code>{`@SpringBootApplication
public class MyApp {
    public static void main(String[] args) {
        SpringApplication.run(MyApp.class, args);
    }
}`}</Code>
                    <P><code>@SpringBootApplication</code> is a composed annotation - it combines three annotations:</P>
                    <Ul items={[
                        <span><strong>@Configuration:</strong> This class is a source of bean definitions.</span>,
                        <span><strong>@EnableAutoConfiguration:</strong> Enable Spring Boot's auto-configuration mechanism.</span>,
                        <span><strong>@ComponentScan:</strong> Scan this package and sub-packages for Spring components.</span>,
                    ]} />
                    <P><code>SpringApplication.run()</code> then bootstraps the entire application.</P>
                </Section>

                <Section title="2. Startup Phases and Timing">
                    <P>Spring Boot startup goes through several distinct phases. Understanding which phase is slow helps you optimise startup time - important in containerised environments where instances start and stop frequently.</P>
                    <ChartCard title="Approximate Startup Time by Phase (ms)" subtitle="Typical Spring Boot app with JPA, Kafka, and Web MVC">
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={startupPhaseData} barSize={40} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis type="number" tickFormatter={v => `${v}ms`} tick={{ fontSize: 11 }} />
                                <YAxis type="category" dataKey="phase" tick={{ fontSize: 11 }} width={120} />
                                <Tooltip formatter={(v) => `${v}ms`} />
                                <Bar dataKey="ms" name="Time (ms)" fill="#f59e0b" radius={[0, 4, 4, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </Section>

                <Section title="3. The ApplicationContext - The Heart of Spring">
                    <P>The ApplicationContext is Spring's IoC (Inversion of Control) container. It's responsible for creating, wiring, and managing the lifecycle of all beans in your application.</P>
                    <P>When Spring Boot starts, it creates an ApplicationContext (specifically a <code>AnnotationConfigServletWebServerApplicationContext</code> for web apps). This context:</P>
                    <Ul items={[
                        <span>Scans for <code>@Component</code>, <code>@Service</code>, <code>@Repository</code>, <code>@Controller</code> classes.</span>,
                        <span>Reads <code>@Configuration</code> classes and their <code>@Bean</code> methods.</span>,
                        <span>Processes auto-configuration classes.</span>,
                        <span>Resolves dependencies and injects them.</span>,
                        <span>Calls lifecycle callbacks (<code>@PostConstruct</code>, <code>InitializingBean</code>).</span>,
                    ]} />
                </Section>

                <Section title="4. Auto-Configuration - The Core of Spring Boot">
                    <P>This is what makes Spring Boot "Boot". Auto-configuration automatically configures your application based on what's on the classpath and what beans you've already defined.</P>
                    <P>It works through <code>@Conditional</code> annotations. Each auto-configuration class only activates if certain conditions are met:</P>
                    <Code>{`@Configuration
@ConditionalOnClass(DataSource.class)          // only if DataSource is on classpath
@ConditionalOnMissingBean(DataSource.class)    // only if you haven't defined your own
public class DataSourceAutoConfiguration {
    @Bean
    public DataSource dataSource() {
        // create a default HikariCP connection pool
    }
}`}</Code>
                    <P>Spring Boot ships with ~150 auto-configuration classes. Here's which ones activate in a typical app:</P>
                    <ChartCard title="Auto-Configuration - Triggered vs Skipped" subtitle="Each auto-config checks conditions before activating">
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={autoConfigData} barSize={20} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis type="number" domain={[0, 1]} tickFormatter={v => v === 1 ? 'Active' : 'Skipped'} tick={{ fontSize: 11 }} />
                                <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={80} />
                                <Tooltip formatter={(v) => v === 1 ? 'Active' : 'Skipped'} />
                                <Bar dataKey="triggered" name="Status" fill="#f59e0b" radius={[0, 4, 4, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartCard>
                    <Callout>Run your app with <code>--debug</code> flag to see a full auto-configuration report - which configs activated and why, and which were skipped and why.</Callout>
                </Section>

                <Section title="5. Bean Lifecycle">
                    <P>A Spring bean goes through a well-defined lifecycle from instantiation to destruction:</P>
                    <Ul items={[
                        <span><strong>1. Instantiation:</strong> Spring calls the constructor.</span>,
                        <span><strong>2. Dependency injection:</strong> Spring injects <code>@Autowired</code> fields/constructors.</span>,
                        <span><strong>3. @PostConstruct:</strong> Your initialisation logic runs here.</span>,
                        <span><strong>4. Bean is ready:</strong> Available for use by the application.</span>,
                        <span><strong>5. @PreDestroy:</strong> Cleanup logic before the context shuts down.</span>,
                    ]} />
                    <Code>{`@Service
public class PaymentService {

    private final PaymentGateway gateway;

    // Constructor injection - preferred over @Autowired on field
    public PaymentService(PaymentGateway gateway) {
        this.gateway = gateway;
    }

    @PostConstruct
    public void init() {
        // runs after injection - good for validation or warm-up
        gateway.healthCheck();
    }

    @PreDestroy
    public void cleanup() {
        // runs before shutdown - close connections, flush buffers
        gateway.close();
    }
}`}</Code>
                </Section>

                <Section title="6. Bean Scopes">
                    <P>By default, all Spring beans are singletons - one instance per ApplicationContext, shared across all requests. This is usually what you want for stateless services.</P>
                    <ChartCard title="Bean Scope - Instances Created per Application Lifecycle" subtitle="Singleton = 1 instance. Prototype = new instance every time.">
                        <ResponsiveContainer width="100%" height={200}>
                            <BarChart data={beanScopeData} barSize={40}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="scope" tick={{ fontSize: 11 }} />
                                <YAxis tick={{ fontSize: 11 }} />
                                <Tooltip />
                                <Bar dataKey="instances" name="Instances" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartCard>
                    <Callout>Never store mutable state in a singleton bean. It's shared across all threads. Use request-scoped beans or local variables for per-request state.</Callout>
                </Section>

                <Section title="7. Dependency Injection - Constructor vs Field">
                    <P>Spring supports three types of injection. Constructor injection is the recommended approach:</P>
                    <Table
                        headers={['Type', 'Example', 'Verdict']}
                        rows={[
                            ['Constructor', '@Autowired on constructor (or implicit with single constructor)', 'Recommended - immutable, testable'],
                            ['Setter',      '@Autowired on setter method',                                    'Use for optional dependencies'],
                            ['Field',       '@Autowired on field directly',                                   'Avoid - hides dependencies, hard to test'],
                        ]}
                    />
                    <P>Constructor injection makes dependencies explicit and allows the class to be instantiated without Spring - making unit tests simple.</P>
                </Section>

                <Section title="8. application.properties - Externalised Configuration">
                    <P>Spring Boot reads configuration from <code>application.properties</code> (or <code>application.yml</code>) and binds values to beans using <code>@Value</code> or <code>@ConfigurationProperties</code>.</P>
                    <Code>{`# application.properties
server.port=8080
spring.datasource.url=jdbc:oracle:thin:@localhost:1521:xe
spring.datasource.username=myuser
spring.kafka.bootstrap-servers=localhost:9092
app.payment.timeout-ms=5000`}</Code>
                    <Code>{`@ConfigurationProperties(prefix = "app.payment")
@Component
public class PaymentConfig {
    private int timeoutMs;
    // getter + setter
}`}</Code>
                    <P>Profiles (<code>application-dev.properties</code>, <code>application-prod.properties</code>) let you have different config per environment. Activate with <code>spring.profiles.active=prod</code>.</P>
                </Section>

                <Section title="9. The Embedded Web Server">
                    <P>Spring Boot embeds Tomcat (default), Jetty, or Undertow directly in the JAR. There's no separate server to install or configure. The JAR is the application.</P>
                    <P>When the context starts, Spring Boot's <code>TomcatServletWebServerFactory</code> creates and starts an embedded Tomcat instance, registers the <code>DispatcherServlet</code>, and begins accepting HTTP requests.</P>
                    <P>This is why you can run a Spring Boot app with <code>java -jar myapp.jar</code> - everything is self-contained.</P>
                </Section>

                <Section title="10. Common Pitfalls">
                    <Ul items={[
                        <span><strong>Circular dependencies:</strong> Bean A needs Bean B, Bean B needs Bean A. Spring will throw an error. Fix by refactoring or using <code>@Lazy</code>.</span>,
                        <span><strong>@Transactional on private methods:</strong> Spring's proxy-based AOP can't intercept private methods. Transactions won't work. Always put <code>@Transactional</code> on public methods.</span>,
                        <span><strong>Calling @Transactional methods internally:</strong> If method A calls method B in the same class, the transaction on B won't activate. The call bypasses the proxy.</span>,
                        <span><strong>Too many beans:</strong> Component scanning the wrong packages creates thousands of unnecessary beans and slows startup.</span>,
                        <span><strong>Not closing resources in @PreDestroy:</strong> Database connections, Kafka producers, and HTTP clients need explicit cleanup on shutdown.</span>,
                    ]} />
                </Section>

                <Section title="11. Actuator - Production Visibility">
                    <P>Spring Boot Actuator exposes endpoints for monitoring and managing your application in production. Add <code>spring-boot-starter-actuator</code> to your dependencies and you get:</P>
                    <Table
                        headers={['Endpoint', 'What it shows']}
                        rows={[
                            ['/actuator/health',   'Application health status - DB, Kafka, disk'],
                            ['/actuator/metrics',  'JVM memory, GC, thread counts, HTTP request stats'],
                            ['/actuator/beans',    'All beans in the ApplicationContext'],
                            ['/actuator/env',      'All configuration properties and their sources'],
                            ['/actuator/loggers',  'Change log levels at runtime without restart'],
                            ['/actuator/threaddump','Current thread state - useful for diagnosing deadlocks'],
                        ]}
                    />
                    <Callout>Secure your Actuator endpoints in production. Exposing <code>/actuator/env</code> publicly can leak credentials. Use Spring Security to restrict access.</Callout>
                </Section>

                <div style={{ border: '1px solid #ccc', padding: 16, marginBottom: 24 }}>
                    <h2 style={{ marginTop: 0 }}>Conclusion</h2>
                    <P>Spring Boot's "magic" is a well-engineered set of conventions. Auto-configuration activates based on conditions. The ApplicationContext manages bean lifecycle. The embedded server makes deployment simple.</P>
                    <p style={{ fontWeight: 'bold' }}>Understanding the internals makes you a better Spring developer - not because you'll rewrite the framework, but because you'll know exactly what it's doing and why.</p>
                </div>

                <p style={{ fontSize: 12, color: '#888', borderTop: '1px solid #ccc', paddingTop: 12, fontStyle: 'italic' }}>
                    Based on Spring Boot 3.x / Spring Framework 6.x. Some details may differ in older versions.
                </p>

                <div style={{ marginTop: 16 }}>
                    <Link to="/learnings" style={{ color: '#00f' }}>← Back to Learnings</Link>
                </div>
            </div>
        </>
    );
}
