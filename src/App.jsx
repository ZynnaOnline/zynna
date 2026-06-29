import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Header from "./component/Header";
import Footer from "./component/Footer";
import LeadForm from "./component/LeadForm";
import ZynnaLoadPage from "./component/ZynnaLoadPage";

import HomeBanner from "./website/home/HomeBanner";
import Projects from "./website/home/zynnaofferings/Projects"
import Curtains from "./website/home/zynnaofferings/Curtains";
import Textiles from "./website/home/zynnaofferings/Textiles";
import Home from "./website/home/zynnaofferings/Home";
import RSD from "./website/RSD";
import Affiliate from "./website/home/zynnaofferings/Affiliate";
import Career from "./website/Career";
import Apply from "./website/form/Apply";

import Journey from "./website/home/aboutus/Journey";
import Vision from "./website/home/aboutus/Vision";
import Leadership from "./website/home/aboutus/Leadership"

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const AppContent = () => {
  const location = useLocation();

  const isHomeBannerPage = location.pathname === "/";
  const [showLoader, setShowLoader] = useState(isHomeBannerPage);

  return (
    <>
      <ScrollToTop />

      {/* Loader */}
      {isHomeBannerPage && showLoader && (
        <ZynnaLoadPage onFinish={() => setShowLoader(false)} />
      )}

      {/* Main Layout */}
      <div
        className={`min-h-screen bg-black text-white flex flex-col ${
          isHomeBannerPage && showLoader
            ? "h-screen overflow-hidden"
            : ""
        }`}
      >
        {/* Header */}
        {!isHomeBannerPage && <Header />}

        {/* Main Content */}
        <main className={`flex-1 ${isHomeBannerPage ? "m-0 p-0" : ""}`}>
          <Routes>
            {/* Home Banner */}
            <Route
              path="/"
              element={<HomeBanner loaderFinished={!showLoader} />}
            />

            {/* Other Pages */}
            <Route path="/curtains" element={<Curtains />} />
            <Route path="/textiles" element={<Textiles />} />
            <Route path="/home" element={<Home />} />
            <Route path="/affiliate" element={<Affiliate />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/rsd" element={<RSD />} />
            <Route path="/career" element={<Career />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="/about/journey" element={<Journey />} />
            <Route path="/about/leadership" element={<Leadership  />} />
            <Route path="/about/vision" element={<Vision  />} />
           
          </Routes>
        </main>

        {/* Footer + Lead Form */}
        {!isHomeBannerPage && <LeadForm />}
        {!isHomeBannerPage && <Footer />}
      </div>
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