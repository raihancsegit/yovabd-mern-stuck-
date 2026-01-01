import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import api from './api/config';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [query, setQuery] = useState("");
  const [sort, setSort] = useState('Popularity:Desc');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // ডাটা ফেচ করার মেইন ফাংশন
  const fetchData = useCallback(async (searchQuery, currentSort, min, max) => {
    if (!searchQuery) return;
    setLoading(true);
    setError("");
    try {
      const res = await api.get(`/search`, {
        params: { q: searchQuery, sort: currentSort, min: min, max: max }
      });
      setProducts(res.data);
      if (res.data.length === 0) setError("No products found for this criteria.");
    } catch (err) {
      setError("Failed to connect to YouvaBD server.");
    } finally {
      setLoading(false);
    }
  }, []);

  // কি-ওয়ার্ড বা সর্ট চেঞ্জ হলে অটো রান হবে
  useEffect(() => {
    fetchData(query, sort, minPrice, maxPrice);
  }, [query, sort, fetchData]);

  // যখন হোমের ফিল্টার বাটন ক্লিক করা হবে
  const handlePriceFilter = (min, max) => {
    setMinPrice(min);
    setMaxPrice(max);
    fetchData(query, sort, min, max); // বাটন ক্লিকে নতুন প্রাইস দিয়ে ফেচ
  };

  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header onSearch={setQuery} />

        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={
              <Home
                products={products}
                loading={loading}
                error={error}
                setSort={setSort}
                onPriceFilter={handlePriceFilter}
                currentSort={sort}
              />
            } />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/product/:id" element={<ProductDetails />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;