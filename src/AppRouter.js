import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import Nav from './nav';
import Home from './Home';
import About from './About';
import Contact from './Contact';
import NotFound from './NotFound';
import Service from './Service';

function AppRouter() {
    return (
        <Router>
            <Nav />
            <Routes>
                <Route path="*" element={<Link to="/" />} />
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/service" element={<Service />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Router>
    );
}

export default AppRouter;
