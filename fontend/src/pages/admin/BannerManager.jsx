import React, { useState, useEffect } from 'react';
import axios from 'axios';
import api from '../../api/config';
import AdminLayout from '../../components/admin/AdminLayout';

const BannerManager = () => {
    const [banners, setBanners] = useState([]);
    const [uploadingIndex, setUploadingIndex] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const token = localStorage.getItem('token');
    const IMGBB_KEY = "ffb3bf369c2524cdd3f63c75a986910b";

    useEffect(() => {
        const fetchBanners = async () => {
            try {
                const res = await api.get('/admin/banners', { headers: { Authorization: `Bearer ${token}` } });
                setBanners(res.data.length > 0 ? res.data : [{ imageUrl: '', link: '' }]);
            } catch (err) { console.log(err); }
        };
        fetchBanners();
    }, [token]);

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
        } catch (err) {
            alert("Image upload failed! Check your internet or API key.");
        } finally {
            setUploadingIndex(null);
        }
    };

    const addRow = () => setBanners([...banners, { imageUrl: '', link: '' }]);

    const removeRow = (index) => {
        if (banners.length === 1) {
            setBanners([{ imageUrl: '', link: '' }]);
        } else {
            setBanners(banners.filter((_, i) => i !== index));
        }
    };

    const handleLinkChange = (index, val) => {
        const newBanners = [...banners];
        newBanners[index].link = val;
        setBanners(newBanners);
    };

    const handleSave = async () => {
        const hasInvalid = banners.some(b => b.imageUrl === "");
        if (hasInvalid) {
            if (!window.confirm("Some rows are empty. These will be removed. Continue?")) return;
        }

        setIsSaving(true);
        try {
            await api.post('/admin/banners/sync', { banners }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert("✅ All Banners Saved to Database!");
            window.location.reload();
        } catch (err) {
            alert("Error: " + (err.response?.data?.error || "Save failed"));
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <AdminLayout>
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div>
                    <h2 className="text-3xl font-black text-white tracking-tight">🖼️ Slider <span className="text-primary">Manager</span></h2>
                    <p className="text-zinc-500 text-sm mt-1">Upload and organize your homepage promotion banners.</p>
                </div>
                <button
                    onClick={addRow}
                    className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-white font-black px-6 py-3 rounded-2xl transition-all active:scale-95 uppercase tracking-widest text-[10px]"
                >
                    + Add New Slide
                </button>
            </div>

            {/* Main Content Card */}
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[32px] shadow-2xl space-y-8">
                {banners.map((banner, index) => (
                    <div key={index} className="flex flex-col md:flex-row items-start md:items-center gap-8 pb-8 border-b border-zinc-800 last:border-0 last:pb-0 group">

                        {/* Image Column */}
                        <div className="w-full md:w-48">
                            <div className="relative aspect-video bg-black rounded-2xl border-2 border-dashed border-zinc-800 overflow-hidden flex items-center justify-center group-hover:border-primary/50 transition-colors">
                                {banner.imageUrl ? (
                                    <img src={banner.imageUrl} className="w-full h-full object-cover" alt="" />
                                ) : (
                                    <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest text-center px-4">No Image Selected</span>
                                )}

                                {uploadingIndex === index && (
                                    <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                                        <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                                    </div>
                                )}
                            </div>

                            <label className="mt-3 block w-full text-center bg-zinc-800 hover:bg-zinc-700 text-primary text-[10px] font-black py-2.5 rounded-xl cursor-pointer transition-all uppercase tracking-widest border border-zinc-700">
                                {uploadingIndex === index ? 'Uploading...' : '📁 Select Photo'}
                                <input type="file" hidden accept="image/*" onChange={(e) => handleFileUpload(index, e.target.files[0])} />
                            </label>
                        </div>

                        {/* Details Column */}
                        <div className="flex-1 w-full space-y-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Banner Image Link</label>
                                <input
                                    type="text"
                                    value={banner.imageUrl}
                                    readOnly
                                    className="w-full bg-black border border-zinc-800 text-cyan-400 p-3 rounded-xl text-xs font-mono outline-none opacity-60"
                                    placeholder="Upload a photo to generate link..."
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Target Action URL (Redirect)</label>
                                <input
                                    type="text"
                                    value={banner.link}
                                    onChange={(e) => handleLinkChange(index, e.target.value)}
                                    className="w-full bg-[#050505] border border-zinc-800 text-white p-3 rounded-xl text-sm outline-none focus:border-primary transition-all"
                                    placeholder="e.g. /search?q=shoes or external link"
                                />
                            </div>
                        </div>

                        {/* Action Column */}
                        <button
                            onClick={() => removeRow(index)}
                            className="p-4 bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all border border-red-500/20 active:scale-90"
                        >
                            🗑️
                        </button>
                    </div>
                ))}

                {/* Footer Action */}
                <div className="pt-6 border-t border-zinc-800 flex justify-end">
                    <button
                        onClick={handleSave}
                        disabled={isSaving || banners.length === 0}
                        className="w-full md:w-auto bg-primary hover:bg-orange-600 text-white font-black px-12 py-4 rounded-2xl shadow-xl shadow-orange-900/20 transition-all active:scale-95 uppercase tracking-widest text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSaving ? 'Processing...' : 'Save All Changes'}
                    </button>
                </div>
            </div>
        </AdminLayout>
    );
};

export default BannerManager;