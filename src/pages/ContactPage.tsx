import React, { useState, JSX } from 'react';
import { Helmet } from 'react-helmet';
import PageHeader from '../components/PageHeader';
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
        <p>Message sent! I'll get back to you soon. <button onClick={() => setStatus('idle')} className="link-btn">Send another</button></p>
    );

    return (
        <div className="form">
            <input value={name} onChange={e => setName(e.target.value)} aria-label="Your name (optional)" autoComplete="name" placeholder="Your name (optional)" />
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email (optional)" aria-label="Your email (optional)" autoComplete="email" type="email" />
            <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Your message" aria-label="Your message" rows={compact ? 3 : 5} />
            {status === 'error' && <p role="alert" className="error">Something went wrong. Email me at <a href="mailto:zeeshanshaikhonline@gmail.com">zeeshanshaikhonline@gmail.com</a></p>}
            <button onClick={send} disabled={!message.trim() || status === 'sending'} className="btn">
                {status === 'sending' ? 'Sending…' : 'Send'}
            </button>
        </div>
    );
}

export default function ContactPage(): JSX.Element {
    return (
        <>
            <Helmet><title>Contact · Zeeshan Shaikh</title></Helmet>
            <PageHeader title="Contact" />
            <div className="page">
                <p>
                    Email: <a href="mailto:zeeshanshaikhonline@gmail.com">zeeshanshaikhonline@gmail.com</a><br />
                    LinkedIn: <a href="https://linkedin.com/in/proteinshaikh" target="_blank" rel="noopener noreferrer">linkedin.com/in/proteinshaikh</a>
                </p>
                <h2>Send a message</h2>
                <ContactForm />
            </div>
        </>
    );
}
