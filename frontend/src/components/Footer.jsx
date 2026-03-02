import React from 'react';

const Footer = () => {
    return (
        <footer style={{ borderTop: '1px solid var(--border)', padding: '2rem 0', marginTop: 'auto', textAlign: 'center' }}>
            <div className="container text-muted">
                <p>&copy; {new Date().getFullYear()} BEUBlog. Eğitim amaçlı geliştirilmiştir.</p>
            </div>
        </footer>
    );
};

export default Footer;
