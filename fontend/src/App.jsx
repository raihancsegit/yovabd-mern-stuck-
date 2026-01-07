import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import api from './api/config';
import Dashboard from './pages/Dashboard';
import AdminRoute from './components/admin/AdminRoute';
import AdminDashboard from './pages/admin/AdminDashboard';
import GeneralSettings from './pages/admin/GeneralSettings';
import BannerManager from './pages/admin/BannerManager'; // নতুন ফাইল

const LayoutWrapper = ({ children, setQuery }) => {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {!isAdminPath && <Header onSearch={setQuery} />}
      <main style={{ flex: 1 }}>
        {children}
      </main>
      {!isAdminPath && <Footer />}
    </div>
  );
};

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState('Popularity:Desc');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minVol, setMinVol] = useState('0');

  const fetchData = useCallback(async (q, s, min, max, vol) => {
    const activeQuery = q || "trending";
    setLoading(true);
    setError("");
    try {
      const res = await api.get(`/search`, {
        params: { q: activeQuery, sort: s, min: min, max: max, minVol: vol }
      });
      setProducts(res.data);
    } catch (err) { setError("Failed to fetch data."); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => {
    fetchData(query, sort, minPrice, maxPrice, minVol);
  }, [query, sort, minPrice, maxPrice, minVol, fetchData]);

  const handlePriceFilter = (min, max, vol) => {
    setMinPrice(min);
    setMaxPrice(max);
    setMinVol(vol);
    fetchData(query, sort, min, max, vol);
  };

  return (
    <Router>
      <LayoutWrapper setQuery={setQuery}>
        <Routes>
          <Route path="/" element={<Home products={products} loading={loading} error={error} setSort={setSort} onPriceFilter={handlePriceFilter} currentSort={sort} onSearch={setQuery} query={query} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/dashboard" element={<Dashboard />} />

          {/* অ্যাডমিন রুটস */}
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/settings" element={<AdminRoute><GeneralSettings /></AdminRoute>} />
          <Route path="/admin/banners" element={<AdminRoute><BannerManager /></AdminRoute>} />
        </Routes>
      </LayoutWrapper>
    </Router>
  );
}

export default App;