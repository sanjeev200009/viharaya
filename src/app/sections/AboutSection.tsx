import { motion } from "motion/react";
import { Button } from "../components/Button";
import { NavigationArrows } from "../components/NavigationArrows";
import imgRectangle23985 from "figma:asset/2150fc621082f4c5dd934465bd2007ca71abb6a6.png";
import imgRectangle23987 from "figma:asset/242351fb1508c31a2aaf253a83d9b8b34cbc78a7.png";

function ContentCard() {
  return (
    <motion.div
      className="absolute h-[522px] left-[134px] top-[102px] w-[793px]"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    >
      <div className="absolute border-3 border-[#fabe06] border-solid h-[522px] left-0 rounded-[32px] top-0 w-[793px]" />
      <div className="-translate-y-1/2 absolute content-stretch flex h-[43px] items-center justify-end left-[47px] rounded-[5px] top-[calc(50%+169px)]">
        <Button>Read More</Button>
      </div>
    </motion.div>
  );
}

export function AboutSection() {
  return (
    <div className="absolute bg-white h-[917px] left-0 overflow-clip top-[1406px] w-full max-w-[1536px]">
      <ContentCard />
      <motion.div 
        className="absolute h-[498px] left-[683px] pointer-events-none rounded-[24px] top-[220px] w-[353px]"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[24px] size-full" src={imgRectangle23985} />
        <div aria-hidden="true" className="absolute border-b-[5.1px] border-l-[5.1px] border-solid border-t-[5.1px] border-white inset-0 rounded-[24px] shadow-[0px_5.1px_15.3px_0px_rgba(0,0,0,0.25)]" />
      </motion.div>
      <motion.div 
        className="absolute h-[498px] left-[1046px] pointer-events-none rounded-[24px] top-[220px] w-[353px]"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[24px] size-full" src={imgRectangle23987} />
        <div aria-hidden="true" className="absolute border-b-[5.1px] border-solid border-t-[5.1px] border-white inset-0 rounded-[24px] shadow-[0px_5.1px_15.3px_0px_rgba(0,0,0,0.25)]" />
      </motion.div>
      <NavigationArrows className="absolute left-[1310px] top-[146px]" />
      <div className="absolute bg-[#fabe06] h-[102px] left-0 top-[815px] w-full" />
      <motion.div 
        className="absolute font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[29px] left-[181px] text-[#252525] text-[16px] text-justify top-[145px] w-[454px] whitespace-pre-wrap"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-justify p-[0px] m-[0px]">Norem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellus.</p>
        <p>&nbsp;</p>
      </motion.div>
      <motion.p 
        className="-translate-x-1/2 absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] left-1/2 text-[#252525] text-[21px] text-center top-[858px] uppercase w-[1198px] whitespace-pre-wrap"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >{` The sin of a life time Are all rendered null Once Weediyagoda is worshiped, a single time. `}</motion.p>
      <motion.p 
        className="-translate-x-1/2 absolute capitalize font-['Poppins:SemiBold',sans-serif] leading-[normal] left-1/2 not-italic text-[#252525] text-[43px] text-center top-[13px] tracking-[-1.29px] w-[803px] whitespace-pre-wrap"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >Weediyagoda Sri Natha Dewalaya</motion.p>
    </div>
  );
}