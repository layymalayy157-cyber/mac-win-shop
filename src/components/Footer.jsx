import React from 'react';
import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{
            marginTop: 'auto',
            padding: '40px 20px',
            background: 'rgba(0, 0, 0, 0.2)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '20px',
            color: 'white'
        }}>
            <div style={{ display: 'flex', gap: '30px' }}>
                <Facebook size={24} style={{ cursor: 'pointer', opacity: 0.8 }} />
                <Twitter size={24} style={{ cursor: 'pointer', opacity: 0.8 }} />
                <Instagram size={24} style={{ cursor: 'pointer', opacity: 0.8 }} />
                <Mail size={24} style={{ cursor: 'pointer', opacity: 0.8 }} />
            </div>

            <div style={{ display: 'flex', gap: '20px', fontSize: '0.9rem', opacity: 0.7 }}>
                <span>Privacy Policy</span>
                <span>Terms of Service</span>
                <span>Contact Us</span>
            </div>

            <p style={{ fontSize: '0.8rem', opacity: 0.5 }}>
                © 2024 Mac & Windows Shop. All rights reserved.
            </p>
        </footer>
    );
};

export default Footer;
