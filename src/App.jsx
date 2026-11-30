import "./App.css"
import HeaderComp from "./component/HeaderComp"
import HeroComp from "./component/HeroComp"
import BenefitsComp from "./component/BenefitsComp"
import AboutComp from "./component/AboutComp"
import BlogComp from "./component/BlogComp"
import VideoComp from "./component/VideoComp"
import GalleryComp from "./component/GalleryComp"
import ContactComp from "./component/ContactComp"
import FooterComp from "./component/FooterComp"
function App() {
  return (
    <div>
        <HeaderComp/>
        <HeroComp/>
        <BenefitsComp/>
        <AboutComp/>
        <BlogComp/>
        <VideoComp/>
        <GalleryComp/>
        <ContactComp/>
        <FooterComp/>

    </div>
  )
}

export default App