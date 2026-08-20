import React from "react";
import {
  MapPin,
  Mail,
  Phone,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form submitted");

    alert("Thank you! Your enquiry has been submitted.");
  };
  
  return (
    <>
    <main className="w-full overflow-hidden bg-[#f8f8f6]">

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative min-h-[55vh] flex items-center justify-center px-6 lg:px-20 bg-[#202020] overflow-hidden">

        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 max-w-[900px] mx-auto text-center text-white">

          <p className="uppercase tracking-[4px] text-[11px] sm:text-sm text-white/70 mb-5">
            Get In Touch
          </p>

          <h1 className="font-serif text-[44px] sm:text-[60px] lg:text-[76px] leading-[1.05] font-normal">
            Contact Us
          </h1>

          <p className="mt-6 max-w-[650px] mx-auto text-white/75 text-[15px] sm:text-[17px] leading-7">
            We would love to hear from you. Connect with the Zynna team
            for enquiries, collaborations, projects and more.
          </p>

        </div>
      </section>


      {/* =========================================================
          CONTACT INFORMATION + FORM
      ========================================================= */}
      <section className="py-20 sm:py-24 lg:py-28 px-6 lg:px-20 bg-[#f8f8f6]">

        <div className="max-w-[1180px] mx-auto">

          {/* Section Heading */}
          <div className="text-center max-w-[700px] mx-auto mb-14">

            <p className="uppercase tracking-[3px] text-xs text-gray-500">
              We Are Here For You
            </p>

            <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[54px] text-[#252525] mt-3">
              Let’s Start a Conversation
            </h2>

            <p className="mt-5 text-gray-600 leading-7 text-[15px]">
              Whether you have a question, want to explore a collaboration,
              or simply want to know more about Zynna, our team is ready
              to connect with you.
            </p>

          </div>


          <div className=" lg:gap-12 items-stretch">

            {/* =====================================================
                LEFT CONTACT CARD
            ===================================================== */}
            <div className="relative bg-[#202020] text-white rounded-[22px] p-8 sm:p-10 lg:p-12 overflow-hidden">

              {/* Decorative Circle */}
              <div className="absolute -right-24 -top-24 w-64 h-64 border border-white/10 rounded-full" />

              <div className="absolute -right-12 -top-12 w-40 h-40 border border-white/10 rounded-full" />


              <div className="relative z-10">

                <p className="uppercase tracking-[3px] text-xs text-white/50">
                  Contact Details
                </p>

                <h3 className="font-serif text-[34px] sm:text-[40px] mt-4 leading-tight">
                  We’d love to hear from you.
                </h3>

                <p className="mt-5 text-white/60 leading-7 text-[14px] sm:text-[15px] max-w-[430px]">
                  Visit us, write to us or give us a call. Our team will be
                  happy to assist you with your enquiry.
                </p>


                {/* Address */}
                <div className="mt-10 flex gap-5">

                  <div className="w-11 h-11 shrink-0 rounded-full border border-white/15 flex items-center justify-center">
                    <MapPin size={19} strokeWidth={1.5} />
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[2px] text-white/40 mb-2">
                      Visit Us
                    </p>

                    <p className="text-[15px] leading-7 text-white/80">
                      S-56/20, DLF Phase-III
                      <br />
                      Gurgaon, India - 122002
                    </p>
                  </div>

                </div>


                {/* Email */}
                <div className="mt-8 flex gap-5">

                  <div className="w-11 h-11 shrink-0 rounded-full border border-white/15 flex items-center justify-center">
                    <Mail size={19} strokeWidth={1.5} />
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[2px] text-white/40 mb-2">
                      Email Us
                    </p>

                    <a
                      href="mailto:info@zynna.in"
                      className="text-[15px] text-white/80 hover:text-white transition"
                    >
                      info@zynna.in
                    </a>
                  </div>

                </div>


                {/* Phone */}
                <div className="mt-8 flex gap-5">

                  <div className="w-11 h-11 shrink-0 rounded-full border border-white/15 flex items-center justify-center">
                    <Phone size={19} strokeWidth={1.5} />
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[2px] text-white/40 mb-2">
                      Call Us
                    </p>

                    <a
                      href="tel:8800361361"
                      className="text-[15px] text-white/80 hover:text-white transition"
                    >
                      +91 88003 61361
                    </a>
                  </div>

                </div>



              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          MAP / LOCATION
      ========================================================= */}
      <section className="px-6 lg:px-20 pb-20 sm:pb-24 lg:pb-28 bg-[#f8f8f6]">

        <div className="max-w-[1180px] mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-[0.7fr_1.3fr] gap-8 items-center">

            {/* Text */}
            <div>

              <p className="uppercase tracking-[3px] text-xs text-gray-400">
                Find Us
              </p>

              <h2 className="font-serif text-[38px] sm:text-[46px] text-[#242424] mt-3 leading-tight">
                Visit the Zynna office
              </h2>

              <p className="mt-5 text-gray-600 text-[15px] leading-7">
                Come visit us at our Gurgaon office and connect with the
                Zynna team.
              </p>

              <div className="mt-7 flex items-start gap-3 text-sm text-gray-600">

                <MapPin
                  size={18}
                  strokeWidth={1.5}
                  className="mt-1 shrink-0"
                />

                <span>
                  S-56/20, DLF Phase-III
                  <br />
                  Gurgaon, India - 122002
                </span>

              </div>

            </div>


            {/* Map */}
<div className="h-[320px] sm:h-[400px] rounded-[22px] overflow-hidden border border-black/[0.06] shadow-sm">

  <iframe
    title="Zynna Gurgaon Location"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.751809215445!2d77.10073927554767!3d28.487020175744558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1ecd4521ec9f%3A0x6c87dc1abbb530c6!2sZynna!5e0!3m2!1sen!2sin!4v1787226021780!5m2!1sen!2sin"
    className="w-full h-full border-0"
    allowFullScreen
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
  ></iframe>

</div>

          </div>

        </div>

      </section>

    </main>


      {/* =========================================================
          MAIN CONTAINER
      ========================================================= */}
      <div className="w-full bg-white text-[#1a1a1a]">
        {/* =====================================================
       MAIN CONTAINER
  ===================================================== */}

        <section className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16 py-16 md:py-24">
          {/* =====================================================
        FORM AREA
    ===================================================== */}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 pt-14 md:pt-20">
            {/* FORM LABEL */}
            <div className="lg:col-span-4">
              <p className="uppercase tracking-[0.24em] text-[11px] text-[#7f7466] mb-5">
                Enquiry Form
              </p>

              <h3 className="text-[32px] sm:text-[38px] md:text-[46px] font-light leading-[1.08] tracking-[-0.02em]">
                Tell Us About
                <br className="hidden sm:block" />
                Your Requirement
              </h3>
            </div>

            {/* FORM */}
            <div className="lg:col-span-8">
              <form
                onSubmit={handleSubmit}
                className="border-t border-[#e7e1d8]"
              >
                {/* FULL NAME */}
                <div className="py-7 md:py-8 border-b border-[#e7e1d8]">
                  <label className="block uppercase tracking-[0.18em] text-[10px] sm:text-[11px] text-[#7f7466] mb-3">
                    Full Name <span className="text-red-600">*</span>
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="Enter your full name"
                    className="
                w-full
                bg-transparent
                border-0
                outline-none
                px-0
                py-2
                text-[16px]
                sm:text-[17px]
                text-[#1a1a1a]
                placeholder:text-[#999]
                focus:ring-0
              "
                  />
                </div>

                {/* EMAIL */}
                <div className="py-7 md:py-8 border-b border-[#e7e1d8]">
                  <label className="block uppercase tracking-[0.18em] text-[10px] sm:text-[11px] text-[#7f7466] mb-3">
                    Email Address <span className="text-red-600">*</span>
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Enter your email address"
                    className="
                w-full
                bg-transparent
                border-0
                outline-none
                px-0
                py-2
                text-[16px]
                sm:text-[17px]
                text-[#1a1a1a]
                placeholder:text-[#999]
                focus:ring-0
              "
                  />
                </div>

                {/* PHONE */}
                <div className="py-7 md:py-8 border-b border-[#e7e1d8]">
                  <label className="block uppercase tracking-[0.18em] text-[10px] sm:text-[11px] text-[#7f7466] mb-3">
                    Phone Number <span className="text-red-600">*</span>
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="Enter your phone number"
                    className="
                w-full
                bg-transparent
                border-0
                outline-none
                px-0
                py-2
                text-[16px]
                sm:text-[17px]
                text-[#1a1a1a]
                placeholder:text-[#999]
                focus:ring-0
              "
                  />
                </div>

                {/* MESSAGE */}
                <div className="py-7 md:py-8 border-b border-[#e7e1d8]">
                  <label className="block uppercase tracking-[0.18em] text-[10px] sm:text-[11px] text-[#7f7466] mb-3">
                    Project Requirement
                  </label>

                  <textarea
                    name="message"
                    placeholder="Tell us about your space or project..."
                    className="
                w-full
                bg-transparent
                border-0
                outline-none
                px-0
                py-2
                h-32
                resize-none
                text-[16px]
                sm:text-[17px]
                leading-8
                text-[#1a1a1a]
                placeholder:text-[#999]
                focus:ring-0
              "
                  />
                </div>

                {/* SUBMIT */}
                <div className="pt-8 md:pt-10">
                  <button
                    type="submit"
                    className="
                inline-flex
                items-center
                justify-center
                bg-[#832a32]
                hover:bg-[#6f2229]
                text-white
                px-8
                sm:px-10
                py-4
                rounded-full
                text-[11px]
                sm:text-xs
                tracking-[0.18em]
                uppercase
                transition-all
                duration-300
                shadow-sm
              "
                  >
                    Submit Enquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>
      </>
  );
};

export default Contact;