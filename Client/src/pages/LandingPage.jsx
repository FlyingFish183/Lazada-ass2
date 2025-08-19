import MainLayout from "../components/layouts/MainLayout.jsx";
import BannerSection from "../components/commons/BannerSection.jsx";
import Voucher from "../components/commons/Vouchers.jsx";
import Categories from "../components/commons/Categories.jsx";
import Products from "../components/commons/Products.jsx";
import SearchBar from "../components/commons/SearchBar.jsx";

const LandingPage = () => {
    return (
        <>

            <BannerSection />
            <Voucher />
            <Categories />
            <Products />
        </>

    );
};

export default LandingPage