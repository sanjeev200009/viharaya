import { Button } from "../components/Button";
import { NavigationArrows } from "../components/NavigationArrows";
import imgFrame44255 from "figma:asset/b5858aa14e17920964df25bd0c270bca3579dfe7.png";
import imgRectangle23985 from "figma:asset/2150fc621082f4c5dd934465bd2007ca71abb6a6.png";
import imgRectangle23987 from "figma:asset/242351fb1508c31a2aaf253a83d9b8b34cbc78a7.png";
import { motion } from "motion/react";

function ContentCard() {
  return (
    <motion.div
      className="absolute h-[522px] left-[134px] top-[3258px] w-[793px]"
      initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
      whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
    >
      <div className="absolute bg-[#ffefbd] border-3 border-[#fabe06] border-solid h-[522px] left-0 rounded-[32px] top-0 w-[793px]" />
      <div className="-translate-y-1/2 absolute content-stretch flex h-[43px] items-center justify-end left-[47px] rounded-[5px] top-[calc(50%+169px)]">
        <Button>Read More</Button>
      </div>
    </motion.div>
  );
}

export function HistorySection() {
  return (
    <>
      <div className="absolute h-[960px] left-0 top-[3016px] w-full max-w-[1536px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#ffefbd] inset-0" />
          <div className="absolute inset-0 opacity-6 overflow-hidden">
            <img
              alt=""
              className="absolute h-[103.48%] left-[0.02%] max-w-none top-[-1.69%] w-full"
              src={imgFrame44255}
            />
          </div>
        </div>
      </div>
      <motion.p
        className="-translate-x-1/2 absolute capitalize font-['Poppins:SemiBold',sans-serif] leading-[56px] left-1/2 not-italic text-[#252525] text-[43px] text-center top-[3112px] tracking-[-1.29px] w-[802px] whitespace-pre-wrap"
        initial={{ opacity: 0, y: -50, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        History of Weediyagoda Raja Maha Viharaya
      </motion.p>
      <ContentCard />
      <motion.div
        className="absolute h-[498px] left-[683px] pointer-events-none rounded-[24px] top-[3375px] w-[353px]"
        initial={{ opacity: 0, x: -80, rotateZ: -5 }}
        whileInView={{ opacity: 1, x: 0, rotateZ: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-cover rounded-[24px] size-full"
          src={imgRectangle23985}
        />
        <div aria-hidden="true" className="absolute border-b-[5.1px] border-l-[5.1px] border-solid border-t-[5.1px] border-white inset-0 rounded-[24px] shadow-[0px_5.1px_15.3px_0px_rgba(0,0,0,0.25)]" />
      </motion.div>
      <motion.div
        className="absolute font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[29px] left-[149px] text-[#252525] text-[16px] text-justify top-[3300px] w-[454px] whitespace-pre-wrap"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <p className="mb-0">
          Norem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis
          molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla
          accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus.
          Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent
          taciti sociosqu ad litora torquent per conubia nostra, per inceptos
          himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante
          pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna.
          Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet
          lacinia. Aliquam in elementum tellus.
        </p>
        <p>&nbsp;</p>
      </motion.div>
      <motion.div
        className="absolute h-[498px] left-[1046px] pointer-events-none rounded-[24px] top-[3375px] w-[353px]"
        initial={{ opacity: 0, x: 80, rotateZ: 5 }}
        whileInView={{ opacity: 1, x: 0, rotateZ: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-cover rounded-[24px] size-full"
          src={imgRectangle23987}
        />
        <div aria-hidden="true" className="absolute border-b-[5.1px] border-solid border-t-[5.1px] border-white inset-0 rounded-[24px] shadow-[0px_5.1px_15.3px_0px_rgba(0,0,0,0.25)]" />
      </motion.div>
      <NavigationArrows className="absolute left-[1310px] top-[3302px]" />
    </>
  );
}