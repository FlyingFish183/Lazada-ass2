const Filter = () => {
    return (
        <div className="w-full max-w-[190px]  rounded-xl shadow-md p-4">
            <h3 className="text-lg font-bold mb-4 text-center">Filters</h3>

            {/* Category */}
            <div className="mb-4">
                <h4 className="text-sm font-semibold mb-2">Category</h4>
                <div className="flex flex-col gap-2 text-sm">
                    <label className="flex items-center gap-2">
                        <input type="radio" name="category" className="accent-blue-600" />
                        Electronics
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="radio" name="category" className="accent-blue-600" />
                        Fashion
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="radio" name="category" className="accent-blue-600" />
                        Books
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="radio" name="category" className="accent-blue-600" />
                        Home
                    </label>
                    <label className="flex items-center gap-2">
                        <button></button>
                        More
                    </label>
                </div>
                <div className = "border-b-1 mt-5 border-gray-300"></div>
            </div>

            {/* Price */}
            <div className="mb-4 mt-5 border-gray-800">
                <h4 className="text-sm font-semibold mb-2">Price</h4>
                <div className="flex items-center gap-2">
                    <input
                        type="number"
                        placeholder="Min"
                        className="w-20 border rounded-md p-1 text-sm"
                    />
                    <span>-</span>
                    <input
                        type="number"
                        placeholder="Max"
                        className="w-20 border rounded-md p-1 text-sm"
                    />
                </div>
                <div className = "border-b-1 mt-5 border-gray-300"></div>
            </div>

            {/* Color */}
            <div className="mb-4">
                <h4 className="text-sm font-semibold mb-2">Color</h4>
                <div className="flex flex-col gap-2 text-sm">
                    <label className="flex items-center gap-2">
                        <input type="checkbox" className="accent-blue-600" /> Red
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="checkbox" className="accent-blue-600" /> Blue
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="checkbox" className="accent-blue-600" /> Green
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="checkbox" className="accent-blue-600" /> Black
                    </label>
                </div>
                <div className = "border-b-1 mt-5 border-gray-300"></div>


            </div>

            {/* Shipping From */}
            <div className="mb-4">
                <h4 className="text-sm font-semibold mb-2">Shipping From</h4>
                <select className="w-full border rounded-md p-2 text-sm">
                    <option>Ho Chi Minh</option>
                    <option>Ha Noi</option>
                    <option>Da Nang</option>
                    <option>Hai Phong</option>
                    <option>Hue</option>
                </select>
                <div className = "border-b-1 mt-5 border-gray-300"></div>

            </div>

            {/* Rating */}
            <div className="mb-4">
                <h4 className="text-sm font-semibold mb-2">Rating</h4>
                <div className="flex flex-col gap-2 text-sm">
                    <label className="flex items-center gap-2">
                        <input type="radio" name="rating" className="accent-blue-600" /> ★★★★☆ & up
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="radio" name="rating" className="accent-blue-600" /> ★★★☆☆ & up
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="radio" name="rating" className="accent-blue-600" /> ★★☆☆☆ & up
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="radio" name="rating" className="accent-blue-600" /> ★☆☆☆☆ & up
                    </label>
                </div>
            </div>


        </div>
    );
};

export default Filter;
