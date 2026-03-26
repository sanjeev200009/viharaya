import { motion } from "motion/react";
import { Link } from "react-router";
import imgAdobeExpressFile52 from "figma:asset/1b8d9d0d2f2f2625d29cfa46427a35ebe03594b6.png";

export function Footer() {
  return (
    <motion.div
      className="relative w-full h-[618.333px]"
      data-name="Footer Section"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute bg-[#fabe06] h-[511px] left-0 top-0 w-full" data-name="Footer">
        <div className="absolute bg-white h-[136px] left-[-134px] rounded-[80px] top-[69px] w-[826px]" />
        <motion.div
          className="absolute h-[110.042px] left-[171px] top-[82px] w-[438px]"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="absolute capitalize font-['Poppins:SemiBold',sans-serif] leading-[33.443px] left-[137.63px] not-italic text-[#252525] text-[23.607px] top-[29.76px] w-[300.369px] whitespace-pre-wrap">
            <p className="mb-0">{`historical weediyagoda `}</p>
            <p>maha viharaya</p>
          </div>
          <div className="absolute h-[110.042px] left-0 top-0 w-[111.592px]" data-name="Adobe Express - file (5) 3">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAdobeExpressFile52} />
          </div>
        </motion.div>

        <motion.div
          className="absolute content-stretch flex flex-col gap-[42.882px] items-start left-[171px] top-[251px] w-[684.778px]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="h-[86.586px] relative shrink-0 w-[311.705px]">
            <div className="absolute content-stretch flex items-center left-0 top-0">
              <div className="h-[31.485px] relative shrink-0 w-[255.032px]">
                <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[normal] left-[47.23px] not-italic text-[#252525] text-[20.676px] top-0 whitespace-nowrap">Call: 04 226 24456</p>
              </div>
            </div>
            <div className="absolute h-[31.485px] left-0 top-[55.1px] w-[311.705px]">
              <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[normal] left-[47.23px] not-italic text-[#252525] text-[20.676px] top-0 whitespace-nowrap">Info@wisdomclean.com.au</p>
            </div>
          </div>
          <div className="font-['Quicksand:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#252525] text-[22.161px] w-[684.778px] whitespace-pre-wrap">
            <p className="mb-0">{`Join our newsletter to stay up to date on `}</p>
            <p>features and releases.</p>
          </div>
        </motion.div>

        <motion.div
          className="absolute content-stretch flex gap-[167px] items-start left-[911px] top-[122px]"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="content-stretch flex flex-col gap-[49.714px] items-start leading-[1.5] relative shrink-0 text-[#252525] w-[176.013px]">
            <p className="font-['Poppins:SemiBold',sans-serif] min-w-full not-italic relative shrink-0 text-[26.666px] w-[min-content]">Quick Links</p>
            <div className="content-stretch flex flex-col font-['Quicksand:SemiBold',sans-serif] font-semibold gap-[37.621px] items-start relative shrink-0 text-[20.513px] w-[99.886px]">
              <Link to="/" className="no-underline text-[#252525] hover:text-[#fabe06] transition-colors"><p className="h-[14.78px] relative shrink-0 w-full">Home</p></Link>
              <Link to="/about" className="no-underline text-[#252525] hover:text-[#fabe06] transition-colors"><p className="h-[14.78px] relative shrink-0 w-full">About</p></Link>
              <p className="h-[14.78px] relative shrink-0 w-full">History</p>
              <p className="h-[14.78px] relative shrink-0 w-full">Dhamma</p>
            </div>
          </div>

          <div className="content-stretch flex flex-col gap-[49.714px] items-start leading-[1.5] relative shrink-0 text-[#252525] w-[176.013px]">
            <p className="font-['Poppins:SemiBold',sans-serif] min-w-full not-italic relative shrink-0 text-[26.872px] w-[min-content] whitespace-pre-wrap">{`    `}</p>
            <div className="content-stretch flex flex-col font-['Quicksand:Medium',sans-serif] font-medium gap-[37.621px] items-start relative shrink-0 text-[20.513px] w-[99.886px]">
              <Link to="/gallery" className="no-underline text-[#252525] hover:text-[#fabe06] transition-colors"><p className="relative shrink-0 whitespace-nowrap">Gallery</p></Link>
              <p className="relative shrink-0 w-[120.068px]">Events</p>
              <p className="relative shrink-0 w-[133.304px]">Contact Us</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bg-black font-['Poppins:Medium',sans-serif] h-[107.333px] leading-[1.5] left-0 not-italic text-[20px] text-white top-[511px] w-full whitespace-nowrap" data-name="Row">
        <p className="absolute left-[164.4px] top-[38.67px]">© 2026 Weediyagoda Maha Viharaya.</p>
        <div className="absolute content-stretch flex gap-[28.098px] items-start left-[1404px] top-[38.7px] underline" data-name="Footer Links">
          <p className="[text-decoration-skip-ink:none] decoration-solid relative shrink-0">Privacy Policy</p>
          <p className="[text-decoration-skip-ink:none] decoration-solid relative shrink-0">Terms of Service</p>
        </div>
      </div>
    </motion.div>
  );
}
