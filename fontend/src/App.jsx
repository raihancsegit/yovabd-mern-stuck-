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
import BannerManager from './pages/admin/BannerManager';
import AdminOrders from './pages/admin/AdminOrders';
import AdminOrderDetails from './pages/admin/AdminOrderDetails';
import UserManager from './pages/admin/UserManager';


const LayoutWrapper = ({ children, setQuery, setProducts, setLoading, setIsImageSearch }) => {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {!isAdminPath && (
        <Header
          onSearch={setQuery}
          setProducts={setProducts}
          setLoading={setLoading}
          setIsImageSearch={setIsImageSearch} // এটি পাস করা হলো
        />
      )}
      <main style={{ flex: 1 }}>{children}</main>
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

  // 🔥 নতুন স্টেট: ইমেজ সার্চ কিনা তা ট্র্যাক করার জন্য
  const [isImageSearch, setIsImageSearch] = useState(false);

  const fetchData = useCallback(async (q, s, min, max, vol) => {
    const activeQuery = q || "trending";
    setLoading(true);
    setError("");
    try {
      const res = await api.get(`/search`, {
        params: { q: activeQuery, sort: s, min: min, max: max, minVol: vol }
      });
      setProducts(res.data);
    } catch (err) {
      setError("Backend connection failed.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // 🔥 যদি এটি ইমেজ সার্চ হয়, তবে টেক্সট সার্চ স্কিপ করো
    if (isImageSearch) {
      setIsImageSearch(false); // পরবর্তী সার্চের জন্য রিসেট করো
      return;
    }

    fetchData(query, sort, minPrice, maxPrice, minVol);
  }, [query, sort, minPrice, maxPrice, minVol, fetchData]); // isImageSearch এখানে দরকার নেই

  const handlePriceFilter = (min, max, vol) => {
    setMinPrice(min);
    setMaxPrice(max);
    setMinVol(vol);
    fetchData(query, sort, min, max, vol);
  };

  return (
    <Router>
      <LayoutWrapper
        setQuery={setQuery}
        setProducts={setProducts}
        setLoading={setLoading}
        setIsImageSearch={setIsImageSearch}
      >
        <Routes>
          <Route path="/" element={<Home products={products} loading={loading} error={error} setSort={setSort} onPriceFilter={handlePriceFilter} currentSort={sort} onSearch={setQuery} query={query} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/settings" element={<AdminRoute><GeneralSettings /></AdminRoute>} />
          <Route path="/admin/banners" element={<AdminRoute><BannerManager /></AdminRoute>} />
          <Route path="/admin/orders" element={<AdminRoute><AdminOrders /></AdminRoute>} />
          <Route path="/admin/orders/:id" element={<AdminRoute><AdminOrderDetails /></AdminRoute>} />
          <Route path="/admin/users" element={<AdminRoute><UserManager /></AdminRoute>} />

        </Routes>
      </LayoutWrapper>
    </Router>
  );
}

export default App;