import React, { JSX } from 'react';
import { Link } from 'react-router-dom';

function Footer(): JSX.Element {
    return (
        <footer className="site-footer">
            <div className="wrap">
                <a className="footer-mail" href="mailto:zeeshanshaikhonline@gmail.com">zeeshanshaikhonline@gmail.com</a>
                <p><Link to="/contact">Send me a message</Link></p>
                <p>© {new Date().getFullYear()} Zeeshan Shaikh · Dubai, UAE</p>
            </div>
        </footer>
    );
}

export default Footer;
