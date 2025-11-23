import React from 'react';
import { Link } from 'react-router-dom';
import { Monitor } from 'lucide-react';

const Header = () => {
    return (
        <header className="header-responsive" style={{
            display: 'flex',
            alignItems: 'center',
            padding: '20px 40px',
            position: 'relative',
            minHeight: '80px',
            zIndex: 100,
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '20px'
        }}>
            <div className="logo glass-panel" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '10px', zIndex: 10 }}>
                <Monitor size={32} color="white" />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>MAC & Windows</span>
                </div>
            </div>

            <nav className="glass-panel nav-responsive" style={{
                padding: '10px 20px',
                display: 'flex',
                gap: '15px',
                flexWrap: 'wrap',
                justifyContent: 'center'
            }}>
                <Link to="/" className="nav-button">Home</Link>
                <Link to="/products" className="nav-button">Products</Link>
                <button className="nav-button">Contact</button>
                <button className="nav-button">About</button>
            </nav>
            <style>{`
                @media (min-width: 769px) {
                    .header-responsive {
                        display: grid !important;
                        grid-template-columns: 1fr auto 1fr;
                        justify-items: center;
                    }
                    .logo {
                        justify-self: start;
                    }
                    .nav-responsive {
                        position: static;
                        transform: none;
                        justify-self: center;
                    }
                }
                @media (max-width: 768px) {
                    .header-responsive {
                        display: flex !important;
                        flex-direction: column;
                        height: auto;
                        padding: 20px 10px;
                    }
                    .nav-responsive {
                        position: static;
                        transform: none;
                        width: 100%;
                    }
                    .glass-button {
                        padding: 8px 16px;
                        font-size: 0.9rem;
                    }
                }
            `}</style>
        </header>
    );
};

export default Header;
