
const SearchInfor = () => {

    return (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b pb-3 mb-4">
            {/* Left: Title + subtitle */}
            <div>
                <h2 className="text-lg font-semibold">Headphone</h2>
                <p className="text-sm text-gray-500">
                    Showing results for in-ear headphones
                </p>
            </div>

            {/* Right: Sort + View */}
            <div className="flex items-center gap-4 mt-3 md:mt-0">
                {/* Sort */}
                <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-600">Sort By:</span>
                    <select className="border rounded-md px-3 py-1 text-sm focus:outline-none focus:ring focus:ring-blue-200">
                        <option>Best Match</option>
                        <option>Lowest Price</option>
                        <option>Highest Price</option>
                        <option>Newest</option>
                    </select>
                </div>


            </div>
        </div>
    );
};

export default SearchInfor;
