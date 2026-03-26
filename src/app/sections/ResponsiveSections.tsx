import { motion } from "motion/react";
import { Button } from "../components/Button";
import { NavigationArrows } from "../components/NavigationArrows";
import imgRectangle23985 from "figma:asset/2150fc621082f4c5dd934465bd2007ca71abb6a6.png";
import imgRectangle23987 from "figma:asset/242351fb1508c31a2aaf253a83d9b8b34cbc78a7.png";
import imgRectangle23998 from "figma:asset/df4caac72c117a890f8bfb31aceb983dcd0e12c0.png";
import imgRectangle23999 from "figma:asset/f2d257b66baa041a0591f60a9c24cbd8efa1ace7.png";
import imgFrame4449167 from "figma:asset/50d4b9095d7c654d3a815ef6d01a45c04d8ca2da.png";
import imgFrame4449183 from "figma:asset/1140b71ca86cc2b817dd2dfbf0e1af361f5751f2.png";
import imgFrame4449184 from "figma:asset/1ccf83be7583924fae1f0e7efda755406df7f4f2.png";
import imgBehanceWeb3Mobile25 from "figma:asset/81636c09937e404acd0cf5a678940c8fac833e95.png";
import imgImage1 from "figma:asset/1eb620d77fdc799e8446e48584c2e64ccbee92cf.png";
import imgFrame44255 from "figma:asset/b5858aa14e17920964df25bd0c270bca3579dfe7.png";

// Responsive About Section
export function ResponsiveAboutSection() {
  return (
    <div className="relative w-full bg-white py-12 md:py-16 lg:py-20 px-4 md:px-8 overflow-hidden">
      {/* Section Title */}
      <motion.p 
        className="font-['Poppins:SemiBold',sans-serif] text-[#252525] text-[28px] md:text-[36px] lg:text-[43px] text-center mb-8 md:mb-12"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        Weediyagoda Sri Natha Dewalaya
      </motion.p>

      {/* Content Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Text Content */}
        <motion.div
          className="order-2 lg:order-1"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <div className="border-3 border-[#fabe06] rounded-[24px] md:rounded-[32px] p-6 md:p-8 lg:p-10">
            <p className="font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[1.8] text-[#252525] text-[14px] md:text-[15px] lg:text-[16px] text-justify mb-6">
              Norem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellus.
            </p>
            <div className="flex justify-center md:justify-start">
              <Button>Read More</Button>
            </div>
          </div>
        </motion.div>

        {/* Images */}
        <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
          <motion.div
            className="rounded-[20px] md:rounded-[24px] overflow-hidden shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img src={imgRectangle23985} alt="" className="w-full h-full object-cover min-h-[200px] md:min-h-[300px]" />
          </motion.div>
          <motion.div
            className="rounded-[20px] md:rounded-[24px] overflow-hidden shadow-lg"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <img src={imgRectangle23987} alt="" className="w-full h-full object-cover min-h-[200px] md:min-h-[300px]" />
          </motion.div>
        </div>
      </div>

      {/* Quote Banner */}
      <motion.div 
        className="bg-[#fabe06] py-8 md:py-12 px-4 -mx-4 md:-mx-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <p className="font-['Quicksand:Bold',sans-serif] font-bold text-[#252525] text-[16px] md:text-[19px] lg:text-[21px] text-center uppercase max-w-4xl mx-auto">
          The sin of a life time Are all rendered null Once Weediyagoda is worshiped, a single time.
        </p>
      </motion.div>
    </div>
  );
}

// Responsive Chief Incumbent Section
export function ResponsiveChiefIncumbentSection() {
  const monkData = [
    { image: imgFrame4449167, name: "Most Ven. Professor Damminda Mahathero" },
    { image: imgFrame4449183, name: "Most Ven. Professor Damminda Mahathero" },
    { image: imgFrame4449184, name: "Most Ven. Professor Damminda Mahathero" },
  ];

  return (
    <div className="relative w-full bg-white py-12 md:py-16 lg:py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {monkData.map((monk, index) => (
            <motion.div
              key={index}
              className="relative rounded-[20px] md:rounded-[25.7px] overflow-hidden shadow-lg group cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <img src={monk.image} alt="" className="w-full h-[400px] md:h-[450px] lg:h-[500px] object-cover" />
              
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Content - Slides from bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 translate-y-full group-hover:translate-y-0 transition-all duration-700 ease-out">
                <p className="font-['Times_New_Roman:Bold',sans-serif] text-[#fabe06] text-[14px] md:text-[16px] lg:text-[17.6px] text-center mb-3">
                  Chief Incumbent (Viharadhipati) of the historic Weediyagoda Raja Maha Viharaya
                </p>
                <p className="font-['Poppins:SemiBold',sans-serif] text-white text-[18px] md:text-[19px] lg:text-[20.8px] text-center mb-5">
                  {monk.name}
                </p>
                
                <div className="flex justify-center">
                  <motion.div
                    className="bg-[#fabe06] px-6 md:px-8 py-3 rounded-full cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <p className="font-['Montserrat:Bold',sans-serif] font-bold text-black text-[12px] md:text-[12.6px]">
                      Read More
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Responsive Events Section
export function ResponsiveEventsSection() {
  const events = [
    { title: "Asala Perahara", description: "Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.", date: "2026.06.12" },
    { title: "Asala Perahara", description: "Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.", date: "2026.06.12" },
    { title: "Asala Perahara", description: "Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.", date: "2026.06.12" },
  ];

  return (
    <div className="relative w-full bg-[#fffae6] py-12 md:py-16 lg:py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.p 
          className="font-['Poppins:SemiBold',sans-serif] text-[#252525] text-[28px] md:text-[32px] lg:text-[37px] text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          Happening Around the Year Events
        </motion.p>

        {/* Event Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-[14px] md:rounded-[14.3px] border-2 border-[#fabe06] shadow-lg overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Event Image */}
              <div className="relative h-[180px] md:h-[202px] overflow-hidden">
                <img src={imgBehanceWeb3Mobile25} alt="" className="w-full h-full object-cover" />
              </div>
              
              {/* Event Content */}
              <div className="p-4 md:p-5">
                <h3 className="font-['Poppins:SemiBold',sans-serif] text-black text-[20px] md:text-[22.4px] mb-3">
                  {event.title}
                </h3>
                <p className="font-['Quicksand:Medium',sans-serif] font-medium text-[#252525] text-[15px] md:text-[16.7px] leading-[1.6] mb-6">
                  {event.description}
                </p>
                
                {/* Buttons */}
                <div className="flex gap-3 flex-wrap">
                  <div className="bg-[#fabe06] px-6 py-2.5 rounded-full flex-1 min-w-[120px] text-center">
                    <p className="font-['Montserrat:Bold',sans-serif] font-bold text-black text-[13px] md:text-[14.3px]">
                      Read More
                    </p>
                  </div>
                  <div className="border-2 border-[#fabe06] px-6 py-2.5 rounded-full flex-1 min-w-[120px] text-center">
                    <p className="font-['Montserrat:Bold',sans-serif] font-bold text-black text-[13px] md:text-[14.3px]">
                      {event.date}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
