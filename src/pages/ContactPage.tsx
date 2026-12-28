import React, { useState, JSX } from 'react';
import { Helmet } from 'react-helmet';
import PageHeader from '../components/PageHeader';
import emailjs from '@emailjs/browser';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const MY_EMAIL = 'zeeshanshaikhonline@gmail.com';

const gmailLink = (body = '') =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${MY_EMAIL}&su=${encodeURIComponent('Hello from your website')}&body=${encodeURIComponent(body)}`;

export function ContactForm({ compact = false }: { compact?: boolean }): JSX.Element {
    const [name,    setName]    = useState('');
    const [email,   setEmail]   = useState('');
    const [message, setMessage] = useState('');
    const [status,  setStatus]  = useState<Status>('idle');

    const send = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim() || status === 'sending') return;
        setStatus('sending');
        // Used by the EmailJS template: see email/contact-template.html
        const replyTo = email.trim() || MY_EMAIL;
        try {
            await emailjs.send(
                process.env.REACT_APP_EMAILJS_SERVICE_ID!,
                process.env.REACT_APP_EMAILJS_TEMPLATE_ID!,
                {
                    from_name: name.trim() || 'Anonymous',
                    from_email: replyTo,
                    reply_to: replyTo,
                    sender_email: email.trim() || 'No email address left',
                    message,
                    sent_at: new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Dubai' }) + ' (Dubai)',
                },
                process.env.REACT_APP_EMAILJS_PUBLIC_KEY!,
            );
            setStatus('sent');
            setName(''); setEmail(''); setMessage('');
        } catch (err) {
            console.error('Contact form failed:', err);
            setStatus('error');
        }
    };

    if (status === 'sent') return (
        <p role="status">Message sent! I'll get back to you soon. <button type="button" onClick={() => setStatus('idle')} className="link-btn">Send another</button></p>
    );

    return (
        <form className="form" onSubmit={send}>
            <input value={name} onChange={e => setName(e.target.value)} aria-label="Your name (optional)" autoComplete="name" placeholder="Your name (optional)" />
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email (optional, so I can reply)" aria-label="Your email (optional, so I can reply)" autoComplete="email" type="email" />
            <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Your message" aria-label="Your message" required rows={compact ? 3 : 5} />
            {status === 'error' && (
                <p role="alert" className="error">
                    Your message didn't go through. <a href={gmailLink(message)} target="_blank" rel="noopener noreferrer">Send it from Gmail instead</a>, or email {MY_EMAIL}.
                </p>
            )}
            <button type="submit" disabled={!message.trim() || status === 'sending'} className="btn">
                {status === 'sending' ? 'Sending…' : 'Send'}
            </button>
        </form>
    );
}

function CopyEmail(): JSX.Element {
    const [label, setLabel] = useState('Copy address');
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(MY_EMAIL);
            setLabel('Copied');
        } catch { setLabel("Couldn't copy"); }
        setTimeout(() => setLabel('Copy address'), 2000);
    };
    return <button type="button" onClick={copy} className="link-btn" aria-live="polite">{label}</button>;
}

export default function ContactPage(): JSX.Element {
    return (
        <>
            <Helmet><title>Contact · Zeeshan Shaikh</title></Helmet>
            <PageHeader title="Contact" />
            <div className="page">
                <p>
                    Email: <a href={`mailto:${MY_EMAIL}`}>{MY_EMAIL}</a><br />
                    <a href={gmailLink()} target="_blank" rel="noopener noreferrer">Open in Gmail</a>{' · '}<CopyEmail /><br />
                    LinkedIn: <a href="https://linkedin.com/in/proteinshaikh" target="_blank" rel="noopener noreferrer">linkedin.com/in/proteinshaikh</a>
                </p>
                <h2>Send a message</h2>
                <ContactForm />
            </div>
        </>
    );
}
