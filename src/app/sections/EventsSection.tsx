import { motion } from "motion/react";
import imgBehanceWeb3Mobile25 from "figma:asset/81636c09937e404acd0cf5a678940c8fac833e95.png";
import imgImage1 from "figma:asset/1eb620d77fdc799e8446e48584c2e64ccbee92cf.png";
import imgBackgroundTemple from "figma:asset/b5858aa14e17920964df25bd0c270bca3579dfe7.png";

interface EventCardProps {
  title: string;
  description: string;
  date: string;
  imageTop?: string;
  delay?: number;
}

function EventCard({ title, description, date, delay = 0 }: EventCardProps) {
  return (
    <motion.div 
      className="bg-white h-[472px] relative rounded-[14.3px] shrink-0 w-[403px]"
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.6, delay }}
    >
      <div className="overflow-clip relative rounded-[inherit] size-full">
        {/* Event Image */}
        <div className="absolute h-[202px] left-[17px] overflow-clip rounded-[7.2px] top-[14.6px] w-[370px]" data-name="Behance web 3 mobile 25">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[7.2px] size-full" src={imgBehanceWeb3Mobile25} />
          <div className="absolute h-[1638px] left-[-220px] top-[-718px] w-[1093px]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute left-[-6.29%] max-w-none size-full top-[-2.55%]" src={imgImage1} />
            </div>
          </div>
        </div>
        
        {/* Event Title */}
        <div className="-translate-x-1/2 absolute h-[30px] left-[calc(50%-78.7px)] top-[248px] w-[213px]">
          <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[normal] left-0 not-italic text-[22.4px] text-black top-0 whitespace-nowrap">{title}</p>
        </div>
        
        {/* Event Description */}
        <p className="absolute font-['Quicksand:Medium',sans-serif] font-medium leading-[25.6px] left-[17px] text-[#252525] text-[16.7px] top-[288px] tracking-[-0.33px] w-[370px]">{description}</p>
        
        {/* Read More Button */}
        <div className="-translate-y-1/2 absolute content-stretch flex h-[43px] items-center justify-end left-[17px] rounded-[5px] top-[calc(50%+176px)]">
          <div className="bg-[#fabe06] content-stretch flex h-[43px] items-center justify-center px-[26px] py-[12.2px] relative rounded-[24px] shrink-0 w-[143px]">
            <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[14.3px] text-black tracking-[0.286px] whitespace-nowrap">Read More</p>
          </div>
        </div>
        
        {/* Date Button */}
        <div className="-translate-y-1/2 absolute content-stretch flex h-[43px] items-center justify-end left-[244px] rounded-[5px] top-[calc(50%+176.6px)]">
          <div className="content-stretch flex h-[43px] items-center justify-center px-[26px] py-[12.2px] relative rounded-[24px] shrink-0 w-[143px]">
            <div aria-hidden="true" className="absolute border-2 border-[#fabe06] border-solid inset-0 pointer-events-none rounded-[24px]" />
            <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[14.3px] text-black tracking-[0.286px] whitespace-nowrap">{date}</p>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#fabe06] border-solid inset-0 pointer-events-none rounded-[14.3px] shadow-[0px_2.85px_5.7px_0px_rgba(0,0,0,0.15)]" />
    </motion.div>
  );
}

export function EventsSection() {
  return (
    <>
      {/* Background Section */}
      <div className="absolute h-[840px] left-0 top-[4800px] w-full max-w-[1536px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#fffae6] inset-0" />
          <div className="absolute inset-0 opacity-20 overflow-hidden">
            <img alt="" className="absolute max-w-none object-cover size-full" src={imgBackgroundTemple} />
          </div>
        </div>
      </div>

      {/* Events Heading */}
      <motion.p 
        className="-translate-x-1/2 absolute font-['Poppins:SemiBold',sans-serif] leading-[48.8px] left-1/2 not-italic text-[#252525] text-[37px] text-center top-[4911px] tracking-[-1.11px] w-[724px]"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >Happening Around the Year Events</motion.p>
      
      {/* Event Cards Container */}
      <div className="absolute content-stretch flex gap-[24px] items-center left-[158px] top-[5038px]">
        <EventCard 
          title="Asala Perahara"
          description="Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis."
          date="2026.06.12"
          delay={0.1}
        />
        <EventCard 
          title="Asala Perahara"
          description="Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis."
          date="2026.06.12"
          delay={0.2}
        />
        <EventCard 
          title="Asala Perahara"
          description="Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis."
          date="2026.06.12"
          delay={0.3}
        />
      </div>
    </>
  );
}