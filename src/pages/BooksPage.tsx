import React, { JSX, useState } from 'react';
import { Helmet } from 'react-helmet';
import PageHeader from '../components/PageHeader';
import { YELLOW, CARMINE, GREEN, LAVENDER } from '../data/palette';
import books, { CATEGORIES, Category } from '../data/books';

const COLOURS = [YELLOW, CARMINE, LAVENDER, GREEN];
const HEIGHTS = [270, 300, 284, 262, 292];

function Shelf({ category, offset }: { category: Category; offset: number }): JSX.Element {
    const shelf = books.filter(b => b.category === category);
    const [open, setOpen] = useState(0);
    const book = shelf[open];

    return (
        <section className="book-section">
            <h2>{category}</h2>
            <div className="book-row">
                {shelf.map((b, i) => (
                    <button
                        key={b.title}
                        type="button"
                        className="book"
                        aria-pressed={i === open}
                        onClick={() => setOpen(i)}
                        style={{ ...COLOURS[(i + offset) % COLOURS.length], height: HEIGHTS[(i + offset) % HEIGHTS.length] }}
                    >
                        <span>{b.title}</span>
                    </button>
                ))}
            </div>
            <div className="book-note" aria-live="polite">
                <h3>{book.title}</h3>
                <p className="muted">{book.author}{book.status === 'reading' && ' · reading now'}</p>
                <p>{book.summary}</p>
                <p>{book.reason}</p>
            </div>
        </section>
    );
}

export default function BooksPage(): JSX.Element {
    return (
        <>
            <Helmet><title>Bookshelf · Zeeshan Shaikh</title></Helmet>
            <PageHeader title="Bookshelf">Books I've read across science, history, money, and the occasional story. Pick one off the shelf for a summary.</PageHeader>
            <div className="wrap books">
                {CATEGORIES.map((cat, i) => <Shelf key={cat} category={cat} offset={i} />)}
            </div>
        </>
    );
}
