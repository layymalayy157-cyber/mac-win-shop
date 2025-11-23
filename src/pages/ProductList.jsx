import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const products = [
    { id: 1, name: 'Adobe Creative Cloud', price: '$2499', image: '/adobe-cc.png', isImage: true },
    { id: 2, name: 'Dell XPS 15', price: '$1899', image: '🖥️' },
    { id: 3, name: 'iMac 24"', price: '$1299', image: '🖥️' },
    { id: 4, name: 'Surface Laptop 4', price: '$1299', image: '💻' },
    { id: 5, name: 'Mac Mini', price: '$699', image: '📦' },
    { id: 6, name: 'Gaming PC', price: '$1500', image: '🎮' },
];

const ProductList = () => {
    return (
        <div className="product-list-page animate-fade-in container">

            <h2 style={{ fontSize: '2.5rem', marginBottom: '30px', textAlign: 'center', marginTop: '40px' }}>Our Products</h2>

            <div className="grid-container" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                {products.map((product) => (
                    <Link key={product.id} to={`/products/${product.id}`} className="glow-card" style={{
                        padding: '20px',
                        textDecoration: 'none',
                        color: 'white',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '15px'
                    }}>
                        <div style={{ fontSize: '8rem', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '220px', width: '100%' }}>
                            {product.isImage ? (
                                <img src={product.image} alt={product.name} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                            ) : (
                                product.image
                            )}
                        </div>
                        <h3 style={{ fontSize: '1.2rem', textAlign: 'center' }}>{product.name}</h3>
                        <span className="glass-button" style={{ fontSize: '0.8rem', padding: '6px 12px' }}>View Details</span>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
