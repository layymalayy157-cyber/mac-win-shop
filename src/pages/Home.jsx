import React from 'react';
import { Link } from 'react-router-dom';
import { Monitor, Smartphone, Laptop } from 'lucide-react';

const Home = () => {
    return (
        <div className="home-page animate-fade-in">
            {/* Main Content */}
            <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '60px' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '40px', textAlign: 'center', textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
                    Welcome to mac and Windows
                </h1>

                <div style={{ marginTop: '40px' }}>
                    <p style={{ fontSize: '1.5rem', opacity: 0.8 }}>Select "Products" from the menu to view our catalog.</p>
                </div>
            </main>
        </div>
    );
};

export default Home;
