// components
import Header from "../components/Header/Header";
import Hero from "../components/Hero/Hero";
import Barbers from "../components/Barbers/Barbers";
import Services from "../components/Services/Services";
import HowItWorks from "../components/HowItWorks/HowITWorks";
import Footer from "../components/Footer/Footer";

export const Home = () => {
    return (
        <div>
            <Header />
            <Hero />
            <Barbers />
            <Services />
            <HowItWorks />
            <Footer />
        </div>
    )
}