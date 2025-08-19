

import Products from "../components/commons/Products";
import Filter from "../components/commons/Filter";
import SearchInfor from "../components/commons/SearchInfor";
import Pagination from "../components/commons/Pagination";

const Searchpage = () => {
    return (
        <div>
            <SearchInfor />
            <div className="relative flex">
                <Filter />
                <div className="flex-1 flex flex-col relative">
                    <div className="relative max-w-[990px] w-full ">
                        <Products />
                        <div className="absolute right-0 -bottom-10">
                            <Pagination />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Searchpage;
