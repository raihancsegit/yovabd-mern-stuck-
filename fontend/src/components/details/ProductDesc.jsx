const ProductDesc = ({ html }) => {
    if (!html) return <p>No detailed description available.</p>;
    return (
        <div
            className="desc-container"
            style={{ width: '100%', overflowX: 'hidden' }}
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
};
export default ProductDesc;