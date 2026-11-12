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
import BrandWebsitesPopup from "./component/BrandWebsitesPopup";

import HomeBanner from "./website/home/HomeBanner";
import Portfolio from "./website/home/zynnaofferings/Protfolio"
import Curtains from "./website/home/zynnaofferings/Curtains";
import Textiles from "./website/home/zynnaofferings/Textiles";
import Home from "./website/home/zynnaofferings/Home";

import Journey from "./website/Journey";
import Vision from "./website/Vision/";
import Leadership from "./website/Leadership"
import Bespokes from "./website/Bespokes";
import Commercial from "./website/Commercial";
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
            <Route path="/journey" element={<Journey />} />
            <Route path="/leadership" element={<Leadership  />} />
            <Route path="/vision" element={<Vision  />} />
            <Route path="/contact" element={<Contact  />} />
            <Route path="/blogs" element={<Blogs  />} />
            <Route path="/bespokes" element={<Bespokes  />} />
            <Route path="/commercial" element={<Commercial  />} />
              <Route path="/consultancy/rsm" element={<RSM  />} />
                <Route path="/consultancy/rsd" element={<RSD  />} />
           
          </Routes>
          <BrandWebsitesPopup />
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