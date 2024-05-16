 
import Bannar2 from '../Componentes/Bannar2';
import DealsAndOffers from '../Componentes/DealsAndOffers';
import Featured from '../Componentes/Featured';
import Footer from '../Componentes/Footer';
import HeroSection from '../Componentes/HeroSection';
import NavBar from '../Componentes/NavBar';
import PopularAirlines from '../Componentes/PopularAirlines';
import Subscribe from '../Componentes/Subscribe';
import Testimonials from '../Componentes/Testimonials';
import Travel from '../Componentes/Travel';

const Homepage = () => {
    return (
        <div>
            <NavBar/>
          
            <Bannar2/>
            <Featured/>
            <DealsAndOffers/>
            <PopularAirlines/>
            <Testimonials/>
            <Travel/>
            <Subscribe/>
            {/* update for test */}
            <Footer/>
        </div>
    );
};

export default Homepage;