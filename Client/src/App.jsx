// App.jsx
import NavBar from "./components/commons/NavBar.jsx";
import SearchBar from "./components/commons/SearchBar.jsx";
import BannerSection from "./components/commons/BannerSection.jsx";
import Voucher from "./components/commons/Vouchers.jsx";
import Categories from "./components/commons/Categories.jsx";



function App() {
    return (<>
            <div className = " h-[2000px]">
                <NavBar></NavBar>
                <SearchBar></SearchBar>

                <div className = "lg:mx-[15%]">
                    <BannerSection></BannerSection>
                    <Voucher></Voucher>
                    <Categories></Categories>
                </div>

            </div>

    </>

);
}

export default App;