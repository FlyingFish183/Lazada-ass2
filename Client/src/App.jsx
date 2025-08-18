// App.jsx
import NavBar from "./components/commons/NavBar.jsx";
import SearchBar from "./components/commons/SearchBar.jsx";
import BannerSection from "./components/commons/BannerSection.jsx";
import Voucher from "./components/commons/Vouchers.jsx";



function App() {
    return (<>
            <div className = " h-[2000px]">
                <NavBar></NavBar>
                <SearchBar></SearchBar>

                <div className = "lg:mx-[15%]">
                    <BannerSection></BannerSection>
                    <Voucher></Voucher>
                </div>

            </div>

    </>

);
}

export default App;