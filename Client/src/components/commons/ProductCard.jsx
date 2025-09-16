import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        // Navigate with query params (productId & sellerId)
        navigate(`/customer/productdetail?productId=${product.id}&shopId=${product.sellerId}`);
    };

    return (
        <div
            className="w-full bg-white rounded-md shadow-sm border border-transparent hover:scale-105 hover:border-blue-400 hover:shadow-lg transition-all duration-200 p-2 flex flex-col justify-between cursor-pointer"
            onClick={handleClick}
        >
            <div>
                <img
                    src={product.img?.[0]?.url || product.img || "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg"}
                    alt={product.name}
                    className="w-full h-24 sm:h-28 object-cover rounded-md mb-1"
                />
                <h3 className="text-xs sm:text-sm font-medium text-gray-800 line-clamp-2 mb-1">
                    {product.name}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-1">{product.category}</p>
            </div>
            <div className="mt-1">
                <p className="text-sm font-bold text-red-600">${product.price}</p>
                <div className="flex items-center">
                    <span className="text-yellow-400 text-xs">★</span>
                    <span className="text-xs text-gray-500 ml-1">({product.rating || 0})</span>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
