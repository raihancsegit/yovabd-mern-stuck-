import React, { useState, useEffect } from 'react';
import axios from 'axios';
import api from '../../api/config';
import AdminLayout from '../../components/admin/AdminLayout';

const BannerManager = () => {
    const [banners, setBanners] = useState([]);
    const [uploadingIndex, setUploadingIndex] = useState(null);
    const token = localStorage.getItem('token');
    const IMGBB_KEY = "ffb3bf369c2524cdd3f63c75a986910b"; // আপনার কী

    useEffect(() => {
        const fetchBanners = async () => {
            const res = await api.get('/admin/banners', { headers: { Authorization: `Bearer ${token}` } });
            setBanners(res.data.length > 0 ? res.data : [{ imageUrl: '', link: '' }]);
        };
        fetchBanners();
    }, [token]);

    // ইমেজ আপলোড লজিক
    const handleFileUpload = async (index, file) => {
        if (!file) return;
        setUploadingIndex(index);
        try {
            const formData = new FormData();
            formData.append('image', file);
            const res = await axios.post(`https://api.imgbb.com/1/upload?key=${IMGBB_KEY}`, formData);
            const newBanners = [...banners];
            newBanners[index].imageUrl = res.data.data.url;
            setBanners(newBanners);
        } catch (err) { alert("Upload failed!"); }
        finally { setUploadingIndex(null); }
    };

    const addRow = () => setBanners([...banners, { imageUrl: '', link: '' }]);
    const removeRow = (index) => setBanners(banners.filter((_, i) => i !== index));
    const handleLinkChange = (index, val) => {
        const newBanners = [...banners];
        newBanners[index].link = val;
        setBanners(newBanners);
    };

    const handleSave = async () => {
        try {
            await api.post('/admin/banners/sync', { banners }, { headers: { Authorization: `Bearer ${token}` } });
            alert("✅ All Banners Saved!");
        } catch (err) { alert("Save failed"); }
    };

    return (
        <AdminLayout>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
                <h2 style={{ color: '#fff' }}>Home Slider Banners</h2>
                <button onClick={addRow} style={addBtn}>+ Add New Slide</button>
            </div>

            <div style={card}>
                {banners.map((banner, index) => (
                    <div key={index} style={repeaterRow}>
                        {/* Image Preview & Upload */}
                        <div style={{ width: '150px' }}>
                            <div style={previewBox}>
                                {banner.imageUrl ? <img src={banner.imageUrl} style={imgThumb} /> : <span style={{ fontSize: '10px' }}>No Image</span>}
                            </div>
                            <label style={uploadLabel}>
                                {uploadingIndex === index ? 'Uploading...' : '📁 Upload Image'}
                                <input type="file" hidden onChange={(e) => handleFileUpload(index, e.target.files[0])} />
                            </label>
                        </div>

                        {/* URL Display & Link Input */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <input type="text" value={banner.imageUrl} readOnly placeholder="Image URL will appear here..." style={darkInpReadOnly} />
                            <input type="text" value={banner.link} onChange={(e) => handleLinkChange(index, e.target.value)} placeholder="Target Link (e.g. /category/men)" style={darkInp} />
                        </div>

                        <button onClick={() => removeRow(index)} style={delBtn}>Remove</button>
                    </div>
                ))}
                <button onClick={handleSave} style={saveBtn}>SAVE ALL CHANGES</button>
            </div>
        </AdminLayout>
    );
};

// Styles
const card = { background: '#111', padding: '30px', borderRadius: '15px', border: '1px solid #222' };
const repeaterRow = { display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '25px', paddingBottom: '25px', borderBottom: '1px solid #222' };
const previewBox = { width: '100%', height: '80px', background: '#000', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px', border: '1px dashed #444', overflow: 'hidden' };
const imgThumb = { width: '100%', height: '100%', objectFit: 'cover' };
const uploadLabel = { display: 'block', textAlign: 'center', fontSize: '11px', background: '#222', padding: '8px', borderRadius: '5px', cursor: 'pointer', color: '#ff6a00', fontWeight: 'bold' };
const darkInp = { padding: '12px', background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px', color: '#fff', outline: 'none' };
const darkInpReadOnly = { ...darkInp, color: '#666', fontSize: '12px', background: '#0a0a0a' };
const addBtn = { padding: '10px 20px', background: 'transparent', color: '#ff6a00', border: '1px solid #ff6a00', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };
const delBtn = { padding: '8px 15px', background: '#300', color: '#f55', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '12px' };
const saveBtn = { width: '100%', padding: '15px', background: '#ff6a00', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer', marginTop: '20px' };

export default BannerManager;