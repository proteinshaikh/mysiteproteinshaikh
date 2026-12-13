import React, { JSX } from 'react';
import { Helmet } from 'react-helmet';
import books, { CATEGORIES, Category } from '../data/books';

const EMOJI: Record<Category, string> = {
    'Science & Philosophy': '🔭',
    'History & Politics':   '🏛️',
    'Investing & Money':    '📈',
    'Biography':            '🧭',
    'Fiction':              '📚',
};

export default function BooksPage(): JSX.Element {
    return (
        <>
            <Helmet><title>Bookshelf · Zeeshan Shaikh</title></Helmet>
            <div className="page">
                <h1>Bookshelf</h1>
                <p>Books I've read across science, history, money, and the occasional story. Click a title for a summary.</p>
                <hr style={{ margin: '16px 0' }} />
                {CATEGORIES.map(cat => {
                    const catBooks = books.filter(b => b.category === cat);
                    return (
                        <div key={cat} style={{ marginBottom: 24 }}>
                            <h2 style={{ fontSize: 16, marginBottom: 8 }}>{EMOJI[cat]} {cat}</h2>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {catBooks.map(book => (
                                    <li key={book.title} style={{ marginBottom: 6, borderBottom: '1px solid #eee', paddingBottom: 6 }}>
                                        <strong>{book.title}</strong> — <span style={{ color: '#555' }}>{book.author}</span>
                                        <br />
                                        <small style={{ color: '#777' }}>{book.summary}</small>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>
        </>
    );
}
