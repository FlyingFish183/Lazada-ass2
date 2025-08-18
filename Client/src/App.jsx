// App.jsx
import NavBar from "./components/commons/NavBar.jsx";
import SearchBar from "./components/commons/SearchBar.jsx";
import BannerSection from "./components/commons/BannerSection.jsx";
import Voucher from "./components/commons/Vouchers.jsx";
import Categories from "./components/commons/Categories.jsx";
import Products from "./components/commons/Products.jsx";
import Footer from "./components/commons/Footer.jsx";



function App() {
    return (<>
            <div className = " h-[2000px] bg-gray-50">
                <NavBar></NavBar>
                <SearchBar></SearchBar>

                <div className = "lg:mx-[15%]">
                    <BannerSection></BannerSection>
                    <Voucher></Voucher>
                    <Categories></Categories>
                    <Products></Products>
                    <Footer></Footer>
                </div>

            </div>

    </>

);
}

export default App;