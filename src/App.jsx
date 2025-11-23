import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import BuilderPage from './pages/BuilderPage';
import Layout from './components/Layout';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          {/* Route for Builder.io pages */}
          <Route path="/builder-demo" element={<BuilderPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
