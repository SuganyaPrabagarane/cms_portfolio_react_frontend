import Footer from './Footer';
import Header from './Header';
// import Footer from "./Footer/Footer";
import { Outlet } from "react-router";

const Portfolio = () =>{
    return(
        <>
        <Header logo='Portfolio'/>
        <main>
        <Outlet />
        </main>
        <Footer year='2025K'/>
        </>
    )
}

export default Portfolio;