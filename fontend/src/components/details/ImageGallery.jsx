import { useState, useEffect } from 'react';

const ImageGallery = ({ mainPic, pictures }) => {
    const [activeImg, setActiveImg] = useState(mainPic);

    // যখন প্রপস চেঞ্জ হবে তখন মেইন ছবি সেট হবে
    useEffect(() => {
        if (mainPic) setActiveImg(mainPic);
    }, [mainPic]);

    if (!mainPic) return null;

    return (
        <div style={{ flex: '1', minWidth: '350px' }}>
            <div style={{ border: '1px solid #eee', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#fff', position: 'relative' }}>
                <img
                    src={activeImg}
                    alt="Main Product"
                    style={{ width: '100%', height: 'auto', display: 'block', transition: '0.3s' }}
                />
            </div>

            {/* থাম্বনেইল লিস্ট */}
            <div style={{ display: 'flex', gap: '8px', marginTop: '12px', overflowX: 'auto', paddingBottom: '5px' }}>
                {pictures && pictures.length > 0 ? (
                    pictures.map((img, i) => (
                        <img
                            key={i}
                            src={img.Url}
                            alt={`thumb-${i}`}
                            onClick={() => setActiveImg(img.Url)}
                            style={{
                                width: '60px',
                                height: '60px',
                                objectFit: 'cover',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                border: activeImg === img.Url ? '2px solid #ff6a00' : '1px solid #ddd',
                                padding: '2px'
                            }}
                        />
                    ))
                ) : (
                    <img src={mainPic} width="60" style={{ borderRadius: '4px', border: '1px solid #ddd' }} alt="" />
                )}
            </div>
        </div>
    );
};

export default ImageGallery;