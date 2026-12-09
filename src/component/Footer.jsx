import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaWhatsapp, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const SOCIAL = [
  { Icon: FaInstagram, link: "https://www.instagram.com/zynnaofficial", name: "Instagram" },
  { Icon: FaFacebookF, link: "https://www.facebook.com/zynnashowroom", name: "Facebook" },
  { Icon: FaWhatsapp, link: "https://wa.me/918800361361", name: "WhatsApp" },
  { Icon: FaXTwitter, link: "https://x.com/zynnacurtains", name: "X" },
  { Icon: FaLinkedinIn, link: "https://www.linkedin.com/in/zynna-curtains-030780434/", name: "LinkedIn" },
];

const Footer = () => (
  <footer className="z-foot">
    <div className="z-foot__cta">
      <h2>See the fabrics in person.</h2>
      <div>
        <button type="button" className="z-btn z-btn--light" data-enquire>Book a studio visit</button>
        <a className="z-btn z-btn--light" style={{ borderColor: "transparent" }} href="https://wa.me/918800361361" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
      </div>
    </div>

    <div className="z-foot__grid">
      <div>
        <h3>Studio</h3>
        <address>
          Zynna Experience &amp; Design Centre<br />
          S-56/20, DLF Phase III<br />
          Gurgaon, Haryana 122002
        </address>
        <p style={{ margin: "1rem 0 0", lineHeight: 1.9 }}>
          <a href="tel:+918800361361">+91 88003 61361</a><br />
          <a href="mailto:info@zynna.in">info@zynna.in</a>
        </p>
        <div className="z-foot__social">
          {SOCIAL.map(({ Icon, link, name }) => (
            <a key={name} href={link} target="_blank" rel="noopener noreferrer" aria-label={name}><Icon size={14} /></a>
          ))}
        </div>
      </div>
      <div>
        <h3>Zynna</h3>
        <ul>
          <li><Link to="/vision">Why Zynna</Link></li>
          <li><Link to="/journey">Our journey</Link></li>
          <li><Link to="/leadership">Leadership</Link></li>
          <li><Link to="/portfolio">Portfolio</Link></li>
          <li><Link to="/blogs">Journal</Link></li>
        </ul>
      </div>
      <div>
        <h3>What we make</h3>
        <ul>
          <li><Link to="/curtains">Curtains</Link></li>
          <li><Link to="/textiles">Textiles</Link></li>
          <li><Link to="/home">Homes</Link></li>
          <li><Link to="/bespokes">Bespoke</Link></li>
          <li><Link to="/commercial">Commercial projects</Link></li>
        </ul>
      </div>
      <div>
        <h3>Family</h3>
        <ul>
          <li><a href="https://zynnaonline.in/" target="_blank" rel="noopener noreferrer">Zynna Online ↗</a></li>
          <li><a href="https://decorguildd.com/" target="_blank" rel="noopener noreferrer">Decor Guildd ↗</a></li>
          <li><Link to="/consultancy/rsm">RSM masterclass</Link></li>
          <li><Link to="/consultancy/rsd">RSD studio</Link></li>
          <li><a href="/pdf/zynna-brochure.pdf" target="_blank" rel="noopener">Download brochure</a></li>
        </ul>
      </div>
    </div>

    <div className="z-foot__mark" aria-hidden="true"><img src="/images/zynna-wordmark-light.png" alt="" data-no-reveal /></div>

    <div className="z-foot__base">
      <span>© {new Date().getFullYear()} Zynna. Think Curtains. Think Zynna.</span>
      <span>Gurgaon, India</span>
    </div>
  </footer>
);

export default Footer;
