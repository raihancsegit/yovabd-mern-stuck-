const Footer = () => {
    return (
        <footer style={{ backgroundColor: '#1a1a1a', color: '#999', paddingTop: '60px', marginTop: '60px', borderTop: '4px solid #ff6a00' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', paddingBottom: '40px' }}>

                <div>
                    <h3 style={{ color: '#fff', marginBottom: '20px' }}>Youva<span style={{ color: '#ff6a00' }}>BD</span></h3>
                    <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
                        YouvaBD is your trusted partner for importing goods from China's biggest marketplaces. We provide a seamless experience with prices in USDT and real-time data tracking.
                    </p>
                </div>

                <div>
                    <h4 style={{ color: '#fff', marginBottom: '20px' }}>Customer Service</h4>
                    <ul style={{ listStyle: 'none', fontSize: '14px', lineHeight: '2.5', padding: 0 }}>
                        <li style={{ cursor: 'pointer' }}>Track Order</li>
                        <li style={{ cursor: 'pointer' }}>Shipping Rates</li>
                        <li style={{ cursor: 'pointer' }}>USDT Payment Guide</li>
                        <li style={{ cursor: 'pointer' }}>Contact Support</li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ color: '#fff', marginBottom: '20px' }}>Quick Contact</h4>
                    <p style={{ fontSize: '14px', marginBottom: '10px' }}>📍 Dhaka Office: YouvaBD Tower, Banani</p>
                    <p style={{ fontSize: '14px', marginBottom: '10px' }}>📞 +880 1XXX XXXXXX</p>
                    <p style={{ fontSize: '14px' }}>📧 hello@youvabd.com</p>
                </div>

            </div>

            <div style={{ backgroundColor: '#111', padding: '20px 0', textAlign: 'center', fontSize: '12px' }}>
                <p>© {new Date().getFullYear()} YouvaBD Platform. Prices are calculated in USDT. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;