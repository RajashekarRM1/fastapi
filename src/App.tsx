import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import HeroSection from "./components/Herosection/HeroSection";
import FeaturePage from "./components/FetaurePage/FeaturePage";
import StatsSection from "./components/statsSection/statsSection";

import Signup from "./Pages/Signup/Signup";
import CitySlider from "./components/CitySlider/citySlider";
import MemoriesSection from "./components/Memories_girls/Memory";
import TestimonialSection from "./Pages/TestimonialSection/TestimonialSection";
import SectionApp from "./Pages/installationApp/AppInstallSection";
import SpotlightSection from "./Pages/spotlightSection/SpotlightSection";
import Footer from "./Pages/Footer/Footer";
import ZoloFilter from "./Pages/search_bar/search";
import AuthPage from "./Pages/Signup/AuthPage";
import ChatWidget from "./Pages/ChatWidget/ChatWidget";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={
          <>
            <HeroSection />
            <FeaturePage />
            <StatsSection />
            <CitySlider/>
            <MemoriesSection/>
            <TestimonialSection/>
            <SectionApp/>
            <SpotlightSection/>
          </>
        } />

        <Route path="/search" element={<ZoloFilter/>}/>
        <Route path="/login" element={<AuthPage />} />

      </Routes>
      <Footer/>
      <ChatWidget/>
    </>
  );
}

export default App;
