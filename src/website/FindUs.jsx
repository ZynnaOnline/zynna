import React from "react";

const FindUs = () => {
  return (
    <section className="min-h-screen bg-white text-black pt-24 md:pt-32 pb-20 md:pb-28">
      <div className="max-w-[1400px] mx-auto w-full px-5 sm:px-6 md:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

        {/* LEFT CONTENT */}
        <div className="lg:col-span-5">
          <p className="uppercase tracking-[0.28em] text-[11px] text-[#7b7b7b] mb-5">
            Find Us
          </p>

          <h1 className="text-[32px] sm:text-[40px] md:text-[52px] lg:text-[60px] font-light leading-[1.08] tracking-[-0.02em] mb-4">
            Zynna Experience & Design Centre
          </h1>

          <p className="text-[15px] md:text-[16px] text-[#555] mb-10 leading-[1.9] max-w-md">
            Zynna’s custom curtain collections are also available through select premium drapery
            showrooms and trusted design partners across key markets. Our growing presence ensures
            that Zynna’s craftsmanship, fabrics, and bespoke expertise remain accessible to clients
            seeking refined, made-to-measure window solutions.
          </p>

          {/* CONTACT DETAILS */}
          <div className="space-y-6 text-[#2a2a2a]">

            <div>
              <p className="text-[12px] uppercase tracking-[0.2em] text-[#8a8a8a] mb-2">
                Address
              </p>
              <p className="text-[15px] md:text-[16px] leading-[1.8]">
                S-56/20, DLF Phase-III,<br />
                Gurgaon – 122002, India
              </p>
            </div>

            <div>
              <p className="text-[12px] uppercase tracking-[0.2em] text-[#8a8a8a] mb-2">
                Phone
              </p>
              <p className="text-[15px] md:text-[16px]">
                088003 61361
              </p>
            </div>

            <div>
              <p className="text-[12px] uppercase tracking-[0.2em] text-[#8a8a8a] mb-2">
                Email
              </p>
              <p className="text-[15px] md:text-[16px]">
                info@zynna.in
              </p>
            </div>

          </div>
        </div>

        {/* RIGHT MAP */}
        <div className="lg:col-span-7 w-full h-[320px] sm:h-[420px] md:h-[520px] lg:h-[600px] overflow-hidden">
          <iframe
            className="w-full h-full"
            src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d112050.38755036592!2d77.05395200000001!3d28.6425088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x390d1ecd4521ec9f%3A0x6c87dc1abbb530c6!2sZynna%2C%20S-56%2C%2020%2C%20S%20Block%2C%20DLF%20Phase%203%2C%20Sector%2024%2C%20Gurugram%2C%20Haryana%20122010!3m2!1d28.4870202!2d77.1033142!5e0!3m2!1sen!2sin!4v1772449110677!5m2!1sen!2sin"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

      </div>
    </section>
  );
};

export default FindUs;