const PriceTiers = ({ tiers }) => {
    if (!tiers || tiers.length === 0) return null;

    return (
        <div style={{ display: 'flex', gap: '15px', margin: '20px 0', flexWrap: 'wrap' }}>
            {tiers.map((tier, index) => (
                <div key={index} style={{
                    flex: 1,
                    minWidth: '100px',
                    padding: '10px',
                    border: '1px solid #ff6a00',
                    borderRadius: '6px',
                    textAlign: 'center',
                    backgroundColor: '#fff7f2'
                }}>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#ff6a00' }}>
                        ${tier.priceUSD}
                    </div>
                    <div style={{ fontSize: '12px', color: '#666' }}>
                        ≥ {tier.min} units
                    </div>
                </div>
            ))}
        </div>
    );
};

export default PriceTiers;