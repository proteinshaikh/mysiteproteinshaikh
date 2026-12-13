import React, { JSX } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProfilePage from './pages/ProfilePage';
import BooksPage from './pages/BooksPage';
import ResumePage from './pages/ResumePage';
import ContactPage from './pages/ContactPage';
import LearningsPage from './pages/LearningsPage';
import AboutPage from './pages/AboutPage';
import ProtectedRoute from './routes/ProtectedRoute';

import ETFArticle from './pages/articles/ETFArticle';
import CalorieArticle from './pages/articles/CalorieArticle';
import MicroservicesArticle from './pages/articles/MicroservicesArticle';
import BuffettArticle from './pages/articles/BuffettArticle';
import SpringBootArticle from './pages/articles/SpringBootArticle';

function App(): JSX.Element {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
                <Route path="/books" element={<BooksPage />} />
                <Route path="/resume" element={<ResumePage />} />
                <Route path="/learnings" element={<LearningsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/articles/etf-investing"        element={<ETFArticle />} />
                <Route path="/articles/calorie-deficit"      element={<CalorieArticle />} />
                <Route path="/articles/microservices"        element={<MicroservicesArticle />} />
                <Route path="/articles/buffett-mental-models" element={<BuffettArticle />} />
                <Route path="/articles/spring-boot-internals" element={<SpringBootArticle />} />
            </Routes>
            <Footer />
        </>
    );
}

export default App;
