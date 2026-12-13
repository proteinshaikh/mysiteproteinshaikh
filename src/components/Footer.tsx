import React, { JSX } from 'react';

function Footer(): JSX.Element {
    return (
        <footer style={{ borderTop: '1px solid #000', padding: '8px 16px', background: '#fff', textAlign: 'center', fontSize: 13 }}>
            © {new Date().getFullYear()} Zeeshan Shaikh · Dubai, UAE ·{' '}
            <a href="mailto:zeeshanshaikhonline@gmail.com" style={{ color: '#00f' }}>zeeshanshaikhonline@gmail.com</a>
        </footer>
    );
}

export default Footer;
