import React, { useState } from 'react';
import { MemoryRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { StoreLayout } from './components/StoreLayout';
import { AdminPanel } from './components/AdminPanel';
import { Login } from './components/Login';
import { INITIAL_PRODUCTS, INITIAL_ORDERS } from './services/mockData';
import { Product, CartItem, Order } from './types';

// App Container Component for State logic
const AppContainer = () => {
  const navigate = useNavigate();
  
  // Application State
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Store Logic
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  // Admin Logic
  const handleLogin = (success: boolean) => {
    if (success) {
      setIsAuthenticated(true);
      navigate('/admin/dashboard');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate('/');
  };

  const handleAddProduct = (product: Product) => {
    setProducts(prev => [product, ...prev]);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <Routes>
      <Route path="/" element={
        <StoreLayout 
          products={products}
          cart={cart}
          addToCart={addToCart}
          removeFromCart={removeFromCart}
          navigateToAdmin={() => navigate('/login')}
        />
      } />
      
      <Route path="/login" element={
        <Login onLogin={handleLogin} onBack={() => navigate('/')} />
      } />

      <Route path="/admin/*" element={
        isAuthenticated ? (
          <AdminPanel 
            products={products}
            orders={orders}
            onLogout={handleLogout}
            onAddProduct={handleAddProduct}
            onDeleteProduct={handleDeleteProduct}
          />
        ) : (
          <Navigate to="/login" replace />
        )
      } />
    </Routes>
  );
};

// Root Component
const App = () => {
  return (
    <MemoryRouter>
      <AppContainer />
    </MemoryRouter>
  );
};

export default App;
