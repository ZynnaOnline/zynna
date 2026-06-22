import React from "react";

const Leadership = () => {
  const desktopBanner =
    "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781083917/WhatsApp_Image_2026-06-10_at_14.56.45_vhnqpz.jpg";

  const mobileBanner =
    "https://res.cloudinary.com/dbkji7rbd/image/upload/v1781083912/WhatsApp_Image_2026-06-10_at_14.56.44_lukpnt.jpg";

  const leaders = [
    {
      image:
        "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782130884/New_Zynna_Brochure_2_page-0004_wzagvk.jpg",
      name: "RETEISH SHARMA",
      role: "PRINCIPAL DESINGER",
      description:
       "During my brief design studies at NID, I visualized a platform wherem I could bring to my clients, the best that the world offers, integrated with Indian aesthetics, purity and culture. It is the perfect time to give the Indian customer the best in terms of taste and sensibilities, And what could be better than choosing window treatment as a platform to do so, After all, it is our home, where the heart sows the seeds of a perfect life",   
    },
    {
      image:
        "https://res.cloudinary.com/dbkji7rbd/image/upload/v1782130884/New_Zynna_Brochure_2_page-0005_qigg8f.jpg",
      name: "RISHABH SHARMA",
      role: "DIRECTOR OF OPERATIONS",
      description:
        "As the CEO of Zynna, I'm honored to lead our team in providing top-notch designer window dressing solutions and home furnishing fabrics through our  extensive dealership network. At Zynna we are passionate about transforming spaces into stunning showcases of style and elegance. Our commitment to quality, innovation, and exceptional customer service drives everything we do. We take pride in exceeding our clients' expectations and setting new benchmarks in the industry. With Zynna you are not just getting products; you're getting a partner dedicated to enhancing your living spaces."
       },
    {
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
      name: "Mr. Karan Singh",
      role: "Managing Director",
      description:
        "Focused on innovation, growth and creating future-ready communities that blend modern infrastructure with natural surroundings.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <section>
        <picture>
          <source media="(max-width:768px)" srcSet={mobileBanner} />
          <img
            src={desktopBanner}
            alt="Leadership"
            className="w-full h-[60vh] md:h-[85vh] object-cover"
          />
        </picture>
      </section>

      {/* Leadership Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-10">
        

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {leaders.map((leader, index) => (
              <div
                key={index}
                className="bg-white border border-neutral-200 overflow-hidden hover:shadow-xl transition-all duration-500"
              >
                <div className="overflow-hidden">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-[380px] md:h-[450px] object-cover hover:scale-105 transition duration-700"
                  />
                </div>

                <div className="p-6 md:p-8">
                  <h3 className="text-2xl font-medium text-black mb-2">
                    {leader.name}
                  </h3>

                  <p className="text-neutral-500 mb-5 text-sm uppercase tracking-wide">
                    {leader.role}
                  </p>

                  <p className="text-neutral-700 leading-7 mb-6">
                    {leader.description}
                  </p>

                 
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Leadership;