import React, { useState, JSX } from 'react';
import { Helmet } from 'react-helmet';
import emailjs from '@emailjs/browser';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function ContactForm({ compact = false }: { compact?: boolean }): JSX.Element {
    const [name,    setName]    = useState('');
    const [email,   setEmail]   = useState('');
    const [message, setMessage] = useState('');
    const [status,  setStatus]  = useState<Status>('idle');

    const send = async () => {
        if (!message.trim()) return;
        setStatus('sending');
        try {
            await emailjs.send(
                process.env.REACT_APP_EMAILJS_SERVICE_ID!,
                process.env.REACT_APP_EMAILJS_TEMPLATE_ID!,
                { from_name: name || 'Anonymous', from_email: email || 'no-email@provided.com', message },
                process.env.REACT_APP_EMAILJS_PUBLIC_KEY!,
            );
            setStatus('sent');
            setName(''); setEmail(''); setMessage('');
        } catch { setStatus('error'); }
    };

    if (status === 'sent') return (
        <p>Message sent! I'll get back to you soon. <button onClick={() => setStatus('idle')} style={{ color: '#00f', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>Send another</button></p>
    );

    const field: React.CSSProperties = { padding: '6px 8px', border: '1px solid #000', width: '100%', fontSize: 15, fontFamily: 'inherit' };
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 500 }}>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name (optional)" style={field} />
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email (optional)" type="email" style={field} />
            <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Your message" rows={compact ? 3 : 5} style={{ ...field, resize: 'vertical' }} />
            {status === 'error' && <p style={{ color: 'red' }}>Something went wrong. Email me at <a href="mailto:zeeshanshaikhonline@gmail.com">zeeshanshaikhonline@gmail.com</a></p>}
            <button onClick={send} disabled={!message.trim() || status === 'sending'} style={{ padding: '6px 16px', cursor: 'pointer', width: 'fit-content', fontSize: 14 }}>
                {status === 'sending' ? 'Sending…' : 'Send'}
            </button>
        </div>
    );
}

export default function ContactPage(): JSX.Element {
    return (
        <>
            <Helmet><title>Contact · Zeeshan Shaikh</title></Helmet>
            <div className="page">
                <h1>Contact</h1>
                <p>
                    Email: <a href="mailto:zeeshanshaikhonline@gmail.com">zeeshanshaikhonline@gmail.com</a><br />
                    LinkedIn: <a href="https://linkedin.com/in/proteinshaikh" target="_blank" rel="noopener noreferrer">linkedin.com/in/proteinshaikh</a>
                </p>
                <hr style={{ margin: '16px 0' }} />
                <h2>Send a message</h2>
                <ContactForm />
            </div>
        </>
    );
}
