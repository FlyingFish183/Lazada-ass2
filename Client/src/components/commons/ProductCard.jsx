import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        // Navigate with query params (productId & sellerId)
        navigate(`/customer/productdetail?productId=${product.id}&shopId=${product.sellerId}`);
    };

    return (
        <div
            className="w-full max-w-[189px] h-[290px] bg-white rounded-md shadow-md border border-transparent hover:scale-101 hover:border-blue-400 hover:shadow-xl transition-shadow p-4 flex flex-col justify-between"
            onClick={handleClick}
        >
            <div>
                <img
                    src={product.img?.[0]?.url || product.img || "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg"}
                    alt={product.name}
                    className="w-full h-42 object-cover rounded-md mb-2"
                />
                <h3 className="text-sm sm:text-base font-medium text-gray-800 line-clamp-1">
                    {product.name}
                </h3>
                <p className="text-xs text-gray-600 line-clamp-1">{product.category}</p>
            </div>
            <div>
                <p className="text-base font-bold text-red-600">${product.price}</p>
                <div className="flex items-center">
                    <span className="text-yellow-400">★</span>
                    <span className="text-xs text-gray-500 ml-1">({product.rating})</span>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
