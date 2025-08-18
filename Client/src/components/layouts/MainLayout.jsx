import NavBar from "../commons/NavBar.jsx";


const MainLayout = ({child}) => {
    return <>

        <NavBar />
        {child}
        <Footer />
    </>
}
export default MainLayout