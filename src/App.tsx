import React, { JSX, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { colourFor } from './data/sections';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import CVPage from './pages/CVPage';
import CoverLetterPage from './pages/CoverLetterPage';
import LearningsPage from './pages/LearningsPage';
import BooksPage from './pages/BooksPage';
import ContactPage from './pages/ContactPage';

import ETFArticle from './pages/articles/ETFArticle';

function App(): JSX.Element {
    const { pathname } = useLocation();
    const { background, color } = colourFor(pathname);

    useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

    return (
        <div className="site" style={{ '--c': background, '--on': color } as React.CSSProperties}>
            <Navbar />
            <main>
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
            </main>
            <Footer />
        </div>
    );
}

export default App;
