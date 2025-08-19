import Products from "../components/commons/Products.jsx";
import Filter from "../components/commons/Filter.jsx";
import SearchInfor from "../components/commons/SearchInfor.jsx";
import Pagination from "../components/commons/Pagination.jsx";

const Searchpage = () => {
    return (
        <div>
            <div>
                <SearchInfor />
            </div>
            <div className="relative flex">
                {/* Sidebar */}
                <Filter />

                {/* Right Content */}
                <div className="flex-1 flex flex-col relative">
                    {/* Products + Load More wrapper */}
                    <div className="relative max-w-[990px] w-full ">
                        <Products />
                        {/* Pagination at bottom-right */}
                        <div className="absolute right-0 -bottom-14">
                            <Pagination />
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Searchpage;
