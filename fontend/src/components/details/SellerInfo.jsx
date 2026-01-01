const SellerInfo = ({ vendor, score, location }) => {
    return (
        <div style={{ padding: '20px', border: '1px solid #eee', borderRadius: '8px' }}>
            <h3 style={{ color: '#ff6a00' }}>🏪 {vendor}</h3>
            <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <p><strong>Shop Score:</strong> {score} / 20</p>
                <p><strong>Location:</strong> {location}</p>
                <p><strong>Provider:</strong> Alibaba 1688 China</p>
                <button style={{ alignSelf: 'flex-start', padding: '10px 20px', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Visit Store</button>
            </div>
        </div>
    );
};
export default SellerInfo;