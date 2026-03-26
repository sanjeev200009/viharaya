import { motion } from "motion/react";
import svgPaths from "../../imports/svg-pzd2pgp4n7";

function PhoneIcon() {
  return (
    <div className="absolute left-0 size-[20px] top-0" data-name="phone">
      <div className="absolute inset-[12.63%_13.04%]" data-name="Icon">
        <div className="absolute inset-[-6.69%_-6.76%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.7822 16.9488">
            <path d={svgPaths.p3b704d00} id="Icon" stroke="var(--stroke-0, #F3E077)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function MailIcon() {
  return (
    <div className="absolute left-0 size-[20px] top-0" data-name="mail-01">
      <div className="absolute inset-[20.83%_12.5%_23.73%_12.5%]" data-name="Icon">
        <div className="absolute inset-[-9.02%_-6.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 13.087">
            <path d={svgPaths.p583f380} id="Icon" stroke="var(--stroke-0, #F3E077)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function TopBar() {
  return (
    <motion.div 
      className="absolute bg-black h-[40px] left-0 top-0 w-full"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div 
        className="absolute content-stretch flex gap-[31px] items-center left-[286px] top-[8px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="h-[16px] relative shrink-0 w-[130px]">
          <div className="absolute h-[16px] left-0 top-0 w-[130px]">
            <p className="absolute font-['Jost:SemiBold',sans-serif] font-semibold leading-[normal] left-[24px] text-[11px] text-white top-0">Call: 04 226 24456</p>
            <PhoneIcon />
          </div>
        </div>
        <div className="flex h-[23px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "21.59375" } as React.CSSProperties}>
          <div className="flex-none rotate-90">
            <div className="h-0 relative w-[23px]">
              <div className="absolute inset-[-2px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.0639 2">
                  <line id="Line 22" stroke="var(--stroke-0, #6C6C6C)" strokeDasharray="4 4" strokeWidth="2" x2="29.0639" y1="1" y2="1" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[16px] relative shrink-0 w-[158px]">
          <MailIcon />
          <p className="absolute font-['Jost:SemiBold',sans-serif] font-semibold leading-[normal] left-[24px] text-[11px] text-white top-0">Info@wisdomclean.com.au</p>
        </div>
      </motion.div>
    </motion.div>
  );
}