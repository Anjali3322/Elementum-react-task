import Banner from "./Components/Banner";
import BannerImages from "./Components/BannerImages";
import Customer from "./Components/Customer";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import NewsLetter from "./Components/NewsLetter";
import ProgressSection from "./Components/ProgressSection";
import Services from "./Components/Services";

function App() {
  return (
    <>
    <Navbar/>
    <Banner/>
    <BannerImages/>
    <ProgressSection/>
    <Services/>
    <Customer/>
    <NewsLetter/>
    <Footer/>
    </>
  );
}

export default App;