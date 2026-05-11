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
import Projects from "./website/Projects";
import Curtain from "./website/Curtain";
import Textile from "./website/Textile";
import Home from "./website/Home";
import RSD from "./website/RSD";
import Affiliate from "./website/Affiliate";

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
            <Route path="/curtain" element={<Curtain />} />
            <Route path="/textile" element={<Textile />} />
            <Route path="/home" element={<Home />} />
            <Route path="/affiliate" element={<Affiliate />} />
            <Route path="/project" element={<Projects />} />
            <Route path="/rsd" element={<RSD />} />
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