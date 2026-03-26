import { Button } from "../components/Button";
import { NavigationArrows } from "../components/NavigationArrows";
import imgRectangle23998 from "figma:asset/df4caac72c117a890f8bfb31aceb983dcd0e12c0.png";
import imgRectangle23999 from "figma:asset/f2d257b66baa041a0591f60a9c24cbd8efa1ace7.png";
import { motion } from "motion/react";

function ContentCard() {
  return (
    <motion.div
      className="absolute h-[522px] left-[605px] top-[4162px] w-[793px]"
      initial={{ opacity: 0, scale: 0.85, rotateX: 10 }}
      whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute border-3 border-[#fabe06] border-solid h-[522px] left-0 rounded-[32px] top-0 w-[793px]" />
      <div className="-translate-y-1/2 absolute content-stretch flex h-[43px] items-center justify-end left-[294px] rounded-[5px] top-[calc(50%+169px)]">
        <Button>Read More</Button>
      </div>
    </motion.div>
  );
}

export function DahamSchoolSection() {
  return (
    <>
      <motion.p
        className="-translate-x-1/2 absolute capitalize font-['Poppins:SemiBold',sans-serif] leading-[normal] left-1/2 not-italic text-[#252525] text-[43px] text-center top-[4072px] tracking-[-1.29px] w-[803px] whitespace-pre-wrap"
        initial={{ opacity: 0, y: -40, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >Weediyagoda Daham School</motion.p>
      <ContentCard />
      <motion.div
        className="absolute h-[498px] left-[138px] pointer-events-none rounded-[24px] top-[4279px] w-[353px]"
        initial={{ opacity: 0, scale: 0.8, x: -100 }}
        whileInView={{ opacity: 1, scale: 1, x: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[24px] size-full" src={imgRectangle23998} />
        <div aria-hidden="true" className="absolute border-b-[5.1px] border-l-[5.1px] border-solid border-t-[5.1px] border-white inset-0 rounded-[24px] shadow-[0px_5.1px_15.3px_0px_rgba(0,0,0,0.25)]" />
      </motion.div>
      <motion.div
        className="absolute font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[29px] left-[898px] text-[#252525] text-[16px] text-justify top-[4204px] w-[454px] whitespace-pre-wrap"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <p className="mb-0">Norem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellus.</p>
        <p>&nbsp;</p>
      </motion.div>
      <motion.div
        className="absolute h-[498px] left-[502px] pointer-events-none rounded-[24px] top-[4279px] w-[353px]"
        initial={{ opacity: 0, scale: 0.8, y: 80 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[24px] size-full" src={imgRectangle23999} />
        <div aria-hidden="true" className="absolute border-b-[5.1px] border-solid border-t-[5.1px] border-white inset-0 rounded-[24px] shadow-[0px_5.1px_15.3px_0px_rgba(0,0,0,0.25)]" />
      </motion.div>
      <NavigationArrows className="absolute left-[141px] top-[4206px]" />
    </>
  );
}