import ProductCard from "./ProductCard.jsx";

const Products = () => {
    const products = [
        { name: "Headphone", img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg", price: 10, category: "Electronics", rating: 4.5, star: "★★★★☆" },
        { name: "Smart Watch", img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg", price: 50, category: "Wearables", rating: 4.0, star: "★★★★☆" },
        { name: "Bluetooth Speaker", img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg", price: 30, category: "Audio", rating: 4.8, star: "★★★★★" },
        { name: "Laptop Bag", img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg", price: 25, category: "Accessories", rating: 3.9, star: "★★★☆☆" },
        { name: "Headphone", img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg", price: 10, category: "Electronics", rating: 4.5, star: "★★★★☆" },
        { name: "Smart Watch", img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg", price: 50, category: "Wearables", rating: 4.0, star: "★★★★☆" },
        { name: "Bluetooth Speaker", img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg", price: 30, category: "Audio", rating: 4.8, star: "★★★★★" },
        { name: "Laptop Bag", img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg", price: 25, category: "Accessories", rating: 3.9, star: "★★★☆☆" },
        { name: "Headphone", img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg", price: 10, category: "Electronics", rating: 4.5, star: "★★★★☆" },
        { name: "Smart Watch", img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg", price: 50, category: "Wearables", rating: 4.0, star: "★★★★☆" },
        { name: "Bluetooth Speaker", img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg", price: 30, category: "Audio", rating: 4.8, star: "★★★★★" },
        { name: "Laptop Bag", img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg", price: 25, category: "Accessories", rating: 3.9, star: "★★★☆☆" },
    ];

    return  (

        <div className="  container mx-auto py-1">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-600 mb-1 ">
                Products
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-1 ">
                {products.map((product, index) => (
                    <ProductCard key={index} product={product}/>
                ))}
            </div>

            {/* Load More Button */}
            <div className="flex justify-center mt-8">
                <button className="px-50 py-2 text-gray-700 font-semibold rounded-md shadow-md border border-transparent hover:scale-102 hover:bg-gray-200 hover:shadow-lg transition-all duration-200">
                    Load More...
                </button>
            </div>
            <div className =" border-b-1 border-gray-300 mt-5"></div>
        </div>
    )
}
export default Products