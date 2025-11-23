import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, CheckCircle } from 'lucide-react';

const products = [
    {
        id: 1,
        name: 'Adobe Creative Cloud',
        price: '470.000Kip',
        image: '/adobe-cc.png',
        isImage: true,
        features: [
            'Log in ใช้งานได้พร้อมกัน 2 เครื่อง',
            'ของแท้ ปลอดภัยสะอาด ไม่มี Virus',
            'Ai Google Gemini 3 Pro',
            'Ai Nano Banana Pro 3'
        ]
    },
    { id: 2, name: 'Dell XPS 15', price: '$1899', image: '🖥️', description: 'Push your creations to the edge with the stunning 4-sided InfinityEdge display.' },
    { id: 3, name: 'iMac 24"', price: '$1299', image: '🖥️', description: 'Say hello to the new iMac. Inspired by the best of Apple. Transformed by the M1 chip.' },
    { id: 4, name: 'Surface Laptop 4', price: '$1299', image: '💻', description: 'Style and speed. Stand out on HD video calls backed by Studio Mics. Capture ideas on the vibrant touchscreen.' },
    { id: 5, name: 'Mac Mini', price: '$699', image: '📦', description: 'New guts. More glory. The Apple M1 chip takes our most versatile, do-it-all desktop into another dimension.' },
    { id: 6, name: 'Gaming PC', price: '$1500', image: '🎮', description: 'High performance gaming PC with latest RTX graphics card and liquid cooling.' },
];

const ProductDetail = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return <div className="container">Product not found</div>;
    }

    return (
        <div className="product-detail-page animate-fade-in container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', paddingTop: '0px' }}>

            <div className="product-detail-container">
                <div style={{ fontSize: '8rem', display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-start', width: '100%', marginBottom: '20px', flex: 1 }}>
                    {product.isImage ? (
                        <img src={product.image} alt={product.name} style={{ maxHeight: '400px', maxWidth: '100%', objectFit: 'contain' }} />
                    ) : (
                        product.image
                    )}
                </div>
                <div className="product-info" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px', justifyContent: 'center' }}>
                    {product.features ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '20px' }}>
                            {product.features.map((feature, index) => (
                                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '1.5rem' }}>
                                    <CheckCircle size={32} color="#fbbf24" fill="#fbbf24" stroke="black" />
                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p style={{ fontSize: '1.2rem', lineHeight: '1.6', textAlign: 'left', maxWidth: '600px' }}>
                            {product.description}
                        </p>
                    )}

                    <div style={{ textAlign: 'center', marginTop: '20px' }}>
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{product.name}</h1>
                        <p style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{product.price}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
