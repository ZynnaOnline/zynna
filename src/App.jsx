
import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Header from "./component/Header";
import Footer from "./component/Footer";
import Contact from "./website/Contact";
import Blogs from "./website/Blogs";
import SingleBlog from "./website/SingleBlog";
import Intro from "./design/Intro";
import SiteEffects from "./design/SiteEffects";
import ThankYou from "./website/ThankYou";
import "./design/design.css";

import HomeBanner from "./website/home/HomeBanner";
import Portfolio from "./website/home/zynnaofferings/Protfolio";
import Curtains from "./website/home/zynnaofferings/Curtains";
import Textiles from "./website/home/zynnaofferings/Textiles";
import Home from "./website/home/zynnaofferings/Home";

import Journey from "./website/Journey";
import Vision from "./website/Vision/";
import Leadership from "./website/Leadership";
import Bespokes from "./website/Bespokes";
import Commercial from "./website/Commercial";
import Whatsapp from "./component/Whatsapp";

import RSD from "./website/RSD";
import RSM from "./website/RSM";

import AdminLogin from "./admin/AdminLogin";
import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./admin/Dashboard";
import BlogList from "./admin/BlogList";
import BlogEditor from "./admin/BlogEditor";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const PublicLayout = () => {
  const { pathname } = useLocation();
  return (
    <>
      <a href="#z-page" className="z-skip">Skip to content</a>
      <Header />

      <div id="z-page" tabIndex={-1} key={pathname} className="z-page-in">
      <Routes>
        <Route path="/" element={<HomeBanner />} />
        <Route path="/curtains" element={<Curtains />} />
        <Route path="/textiles" element={<Textiles />} />
        <Route path="/home" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/leadership" element={<Leadership />} />
        <Route path="/vision" element={<Vision />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:slug" element={<SingleBlog />} />

        <Route path="/bespokes" element={<Bespokes />} />
        <Route path="/commercial" element={<Commercial />} />
        <Route path="/consultancy/rsm" element={<RSM />} />
        <Route path="/consultancy/rsd" element={<RSD />} />
        <Route path="/thank-you" element={<ThankYou />} />
      </Routes>
      </div>

      <Whatsapp />
      <Footer />
    </>
  );
};

const AppContent = () => {
  return (
    <>
      <SiteEffects />
      <Intro />

      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="blogs" element={<BlogList />} />
          <Route path="blogs/new" element={<BlogEditor />} />
          <Route path="blogs/edit/:id" element={<BlogEditor />} />
        </Route>

        <Route path="/*" element={<PublicLayout />} />
      </Routes>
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
