import React from "react"; 
import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaPhoneAlt,
  FaPinterest,
  FaLinkedinIn
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {

  const socials = [
    { Icon: FaInstagram, link: "https://www.instagram.com/zynnaofficial" },
    { Icon: FaFacebookF, link: "https://www.facebook.com/zynnashowroom" },
    { Icon: FaWhatsapp, link: "https://wa.me/918800361361" },
    { Icon: FaXTwitter, link: "https://x.com/zynnashowroom" },
    { Icon: FaPinterest, link: "https://in.pinterest.com/zynnashowroom" },
    { Icon: FaLinkedinIn, link: "https://www.linkedin.com/company/zynna" }
  ];

  return (
    <>
      {/* QUERY SECTION */}
      <section className="w-full bg-white py-20 border-t border-[#e5e2de]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

          <div className="flex justify-center">
            <div className="relative w-64 h-80 bg-[#1f1f1f] rounded-xl flex flex-col justify-center px-8">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-24 h-10 bg-[#1f1f1f] rounded-t-xl"></div>

              <div className="space-y-6">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex items-center gap-4">
                    <div className="w-6 h-6 border border-white/70 flex items-center justify-center">
                      <div className="w-3 h-3 bg-white"></div>
                    </div>
                    <div className="h-px w-32 bg-white/70"></div>
                  </div>
                ))}
              </div>

              <div className="absolute bottom-6 right-6">
                <div className="w-10 h-10 bg-white rounded-full mb-2"></div>
                <div className="w-14 h-6 bg-white rounded-full"></div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-semibold mb-3 text-[#832a32]">
              Have a Query ?
            </h2>

            <p className=" text-[#1f1f1f]/70 mb-10">
              Share Your Requirements and Our Team Will Connect With You.
              Let’s create spaces that feel intentional, refined, and enduring.
              Connect with Zynna to discuss projects, collaborations, or partnerships.
              Every inquiry is handled with discretion, care and professional attention.
            </p>

            <form className="space-y-6">
              {["Full Name", "Email Address", "Phone Number"].map((ph, i) => (
                <input
                  key={i}
                  type="text"
                  placeholder={ph}
                  className="w-full border border-[#e5e2de] px-4 py-3 bg-transparent
                             placeholder-[#9b9b9b] text-[#1f1f1f]
                             focus:outline-none focus:border-[#832a32]"
                />
              ))}

              <textarea
                placeholder="Your Query"
                rows="4"
                className="w-full border border-[#e5e2de] px-4 py-3 bg-transparent
                           placeholder-[#9b9b9b] text-[#1f1f1f]
                           focus:outline-none focus:border-[#832a32]"
              />

              <button
                type="submit"
                className="animate-bounce bg-[#832a32] text-white px-8 py-3 mt-2 hover:bg-[#6f232a] transition"
              >
                Submit Query
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* FOOTER */}

  <footer className="w-full bg-[#832a32] text-white border-t border-[#e5e2de]">

  <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-15 items-start">

    {/* LEFT LINKS */}
    <nav className="space-y-6 text-xl md:text-2xl font-['Playfair_Display']">
      {[
        ["Zynna", "/"],
        ["Zynna Curtains", "/curtains"],
        ["Zynna Textiles", "/textiles"],
        ["Zynna Home", "/home"],
        ["Zynna Affiliate", "/affiliate"],
        ["Zynna Projects", "/projects"],
        ["RSD", "/rsd"],
      ].map(([label, link]) => (
        <a
          key={label}
          href={link}
          className="block hover:text-[#832a32] transition"
        >
          {label}
        </a>
      ))}
    </nav>

    {/* CENTER ADDRESS */}
    <address className="not-italic text-lg md:text-xl">
      <p className="mb-5 leading-8">
        S-56/20, DLF Phase-III
        <br />
        Gurgaon, India-122002
      </p>

      <p className="font-medium">
        Email:
        <a
          href="mailto:admin@zynna.in"
          className="hover:text-[#832a32] transition ml-2"
        >
          info@zynna.in
        </a>
      </p>

      <a
        href="tel:+918800361361"
        className="flex items-center gap-3 mt-4 hover:text-[#832a32] transition"
      >
        <FaPhoneAlt />
        <span>8800361361</span>
      </a>
    </address>

    {/* RIGHT MAP */}
   <a
  href="https://maps.google.com/?q=Zynna Gurgaon"
  target="_self"
  className="block w-full h-[260px] md:h-[320px] overflow-hidden rounded-2xl shadow-lg group relative"
>
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.751809215445!2d77.10073927554767!3d28.487020175744558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1ecd4521ec9f%3A0x6c87dc1abbb530c6!2sZynna!5e0!3m2!1sen!2sin!4v1779101011501!5m2!1sen!2sin"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    loading="lazy"
    className="w-full h-full"
  />

  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition duration-300" />
</a>

  </div>

  {/* BOTTOM */}
  <div className="border-t border-black bg-white">
    <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-6">

      <p className="text-black">Zynna.in © 2026</p>

      <div className="flex gap-6 text-2xl">
        {socials.map(({ Icon, link }, i) => {
          const colors = [
            "#E4405F",
            "#1877F2",
            "#25D366",
            "#000000",
            "#E60023",
            "#0A66C2",
          ];

          return (
            <a key={i} href={link}>
              <Icon
                className="hover:scale-110 transition cursor-pointer"
                style={{ color: colors[i] }}
              />
            </a>
          );
        })}
      </div>

    </div>
  </div>

</footer>


    </>
  );
};

export default Footer;
