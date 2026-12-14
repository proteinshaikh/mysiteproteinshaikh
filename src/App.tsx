import React, { JSX } from 'react';
import { Routes, Route } from 'react-router-dom';

import Footer from './components/Footer';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import CVPage from './pages/CVPage';
import CoverLetterPage from './pages/CoverLetterPage';
import LearningsPage from './pages/LearningsPage';
import BooksPage from './pages/BooksPage';
import ContactPage from './pages/ContactPage';

import ETFArticle from './pages/articles/ETFArticle';

function App(): JSX.Element {
    return (
        <>
            <header style={{ borderBottom: '1px solid #000', padding: '8px 16px' }}>
                <div style={{ maxWidth: 760, margin: '0 auto' }}>
                    <a href="/" style={{ fontWeight: 'bold', textDecoration: 'none', color: '#1a3a6b', fontSize: '1.6em', letterSpacing: '0.02em' }}>proteinshaikh.com</a>
                </div>
            </header>
            <Routes>
                <Route path="/"             element={<Home />} />
                <Route path="/about"        element={<AboutPage />} />
                <Route path="/cv"           element={<CVPage />} />
                <Route path="/cover-letter" element={<CoverLetterPage />} />
                <Route path="/learnings"    element={<LearningsPage />} />
                <Route path="/books"        element={<BooksPage />} />
                <Route path="/contact"      element={<ContactPage />} />
                <Route path="/articles/etf-investing" element={<ETFArticle />} />
            </Routes>
            <Footer />
        </>
    );
}

export default App;
