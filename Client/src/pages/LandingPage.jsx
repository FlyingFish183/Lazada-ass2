import MainLayout from "../components/layouts/MainLayout.jsx";

const LandingPage = () => {
    return (
        <MainLayout>
            <Searchbar />
            <Banner />
            <VouchersSection />
            <CategoriesSection />
            <ProductSection />
        </MainLayout>
    );
};
