import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Header from "./component/Header";
import Footer from "./component/Footer";
import Contact from "./website/Contact"
import Blogs from "./website/Blogs"

import HomeBanner from "./website/home/HomeBanner";
import Portfolio from "./website/home/zynnaofferings/Protfolio"
import Curtains from "./website/home/zynnaofferings/Curtains";
import Textiles from "./website/home/zynnaofferings/Textiles";
import Home from "./website/home/zynnaofferings/Home";
import RSD from "./website/RSD";
import Career from "./website/Career";
import Apply from "./component/Apply";
import Journey from "./website/home/aboutus/Journey";
import Vision from "./website/home/aboutus/Vision";
import Leadership from "./website/home/aboutus/Leadership"
import Bespokes from "./website/Bespokes";
import Commercial from "./website/Commercial";
import Consultancy from "./website/Consultancy"
import Whatsapp from "./component/Whatsapp";
import  RSD from "./website/RSD"
import RSM from "./website/RSM"


const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const AppContent = () => {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />

    <Header/>
    
          <Routes>
            {/* Home Banner */}
            <Route path="/" element={<HomeBanner />} />

            {/* Other Pages */}
            
            <Route path="/curtains" element={<Curtains />} />
            <Route path="/textiles" element={<Textiles />} />
            <Route path="/home" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/rsd" element={<RSD />} />
            <Route path="/career" element={<Career />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="/about/journey" element={<Journey />} />
            <Route path="/about/leadership" element={<Leadership  />} />
            <Route path="/about/vision" element={<Vision  />} />
            <Route path="/contact" element={<Contact  />} />
            <Route path="/blogs" element={<Blogs  />} />
            <Route path="/bespokes" element={<Bespokes  />} />
            <Route path="/commercial" element={<Commercial  />} />
            <Route path="/consultancy" element={<Consultancy  />} />
              <Route path="/consultancy/rsm" element={<RSM  />} />
                <Route path="/consultancy/rsd" element={<RSD  />} />
           
          </Routes>
  
     <Whatsapp />

    <Footer />
      
    </>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;