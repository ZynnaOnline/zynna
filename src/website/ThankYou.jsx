import { Link } from "react-router-dom";

export default function ThankYou() {
  return (
    <main>
      <section className="z-thanks">
        <div>
          <div className="z-thanks__tick" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24"><path d="M5 12.5 10 17 19 7" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
          </div>
          <h1>Thank you.</h1>
          <p>
            We have your enquiry. Someone from the Zynna studio will call you within one working day to fix a time for your visit.
            If it’s urgent, call us on +91 88003 61361.
          </p>
          <div style={{ display: "flex", gap: ".8rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/curtains" className="z-btn">See the curtains</Link>
            <a href="https://wa.me/918800361361" target="_blank" rel="noopener noreferrer" className="z-btn z-btn--ghost">WhatsApp us</a>
          </div>
        </div>
      </section>
    </main>
  );
}
