import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        // Navigate with query params (productId & sellerId)
        navigate(`/customer/productdetail?productId=${product.id}&shopId=${product.sellerId}`);
    };

    return (
        <div
            className="w-full bg-white rounded-lg shadow-sm border border-gray-200 hover:scale-105 hover:border-blue-400 hover:shadow-lg transition-all duration-200 p-3 flex flex-col justify-between cursor-pointer h-full"
            onClick={handleClick}
        >
            <div className="flex-grow">
                <div className="relative mb-3">
                    <img
                        src={(() => {
                            // Debug logging
                            console.log('ProductCard - Product:', product.name, 'Images:', product.img);
                            
                            // Check for images in different possible formats
                            let imageUrl = null;
                            
                            if (product.img && Array.isArray(product.img) && product.img.length > 0) {
                                imageUrl = product.img[0].url || product.img[0];
                            } else if (product.img && typeof product.img === 'string') {
                                imageUrl = product.img;
                            } else if (product.image) {
                                imageUrl = product.image;
                            }
                            
                            console.log('ProductCard - Resolved image URL:', imageUrl);
                            
                            return imageUrl || "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg";
                        })()}
                        alt={product.name}
                        className="w-full h-32 sm:h-36 object-cover rounded-md"
                        onError={(e) => {
                            console.error('ProductCard - Image load error for:', e.target.src);
                            e.target.src = "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg";
                        }}
                        onLoad={() => {
                            console.log('ProductCard - Image loaded successfully:', e.target.src);
                        }}
                    />
                </div>
                <h3 className="text-sm sm:text-base font-medium text-gray-800 line-clamp-2 mb-2 leading-tight">
                    {product.name}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-1 mb-2">{product.category}</p>
            </div>
            <div className="mt-auto">
                <p className="text-base sm:text-lg font-bold text-red-600 mb-2">${product.price}</p>
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <span className="text-yellow-400 text-sm">★</span>
                        <span className="text-sm text-gray-500 ml-1">({product.rating || 0})</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
