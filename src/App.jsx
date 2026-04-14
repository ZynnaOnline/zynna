import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Header from "./component/Header";
import Footer from "./component/Footer";
import LeadForm from "./component/LeadForm";
import Banner from "./component/Banner";
import ZynnaLoadPage from "./component/ZynnaLoadPage";

import HomeBanner from "./website/home/HomeBanner";
import Home from "./website/Home";
import Contact from "./website/Contact";
import Projects from "./website/Projects";
import Zynna from "./website/Zynna";
import Textile from "./website/Textile";
import ZynnaHomes from "./website/ZynnaHomes";
import RSD from "./website/RSD";
import FindUs from "./website/FindUs";
import Foundation from "./website/Foundation";
import ArtAndCraft from "./website/ArtAndCraft";
import Affiliate from "./website/Affiliate";


const AppContent = () => {
  const location = useLocation();
  const isHomeBannerPage = location.pathname === "/";
  const [showLoader, setShowLoader] = useState(isHomeBannerPage);

  return (
    <>
      {isHomeBannerPage && showLoader && (
        <ZynnaLoadPage onFinish={() => setShowLoader(false)} />
      )}

      <div
        className={`font-poppins min-h-screen bg-black text-white flex flex-col ${isHomeBannerPage && showLoader ? "h-screen overflow-hidden" : ""
          }`}
      >
        {!isHomeBannerPage && <Header />}
        {!isHomeBannerPage && <Banner />}

        <main className={`flex-1 ${isHomeBannerPage ? "m-0 p-0" : ""}`}>
          <Routes>
            <Route
              path="/"
              element={<HomeBanner loaderFinished={!showLoader} />}
            />

            <Route path="/home" element={<Home />} />
            <Route path="/foundation" element={<Foundation />} />
            <Route path="/zynna" element={<Zynna />} />
            <Route path="/textile" element={<Textile />} />
            <Route path="/homes" element={<ZynnaHomes />} />
            <Route path="/affiliate" element={<Affiliate />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/rsd" element={<RSD />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/find-us" element={<FindUs />} />
            <Route path="/art-and-craft" element={<ArtAndCraft />} />
          </Routes>
        </main>
        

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