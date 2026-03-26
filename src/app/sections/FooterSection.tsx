import imgAdobeExpressFile53 from "figma:asset/1b8d9d0d2f2f2625d29cfa46427a35ebe03594b6.png";
import svgPaths from "../../imports/svg-dfqltbpmir";
import { motion } from "motion/react";

function PhoneIcon() {
  return (
    <div className="absolute left-0 size-[31.485px] top-0" data-name="phone">
      <div className="absolute inset-[12.63%_13.04%]" data-name="Icon">
        <div className="absolute inset-[-6.69%_-6.76%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.4197 26.682">
            <path d={svgPaths.p2eadfac0} id="Icon" stroke="var(--stroke-0, #252525)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.14854" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function MailIcon() {
  return (
    <div className="absolute left-0 size-[31.485px] top-0" data-name="mail-01">
      <div className="absolute inset-[20.83%_12.5%_23.73%_12.5%]" data-name="Icon">
        <div className="absolute inset-[-9.02%_-6.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.7626 20.6024">
            <path d={svgPaths.p33478c00} id="Icon" stroke="var(--stroke-0, #252525)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.14854" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function FacebookIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[32.247px]" data-name="Icon / Facebook">
      <div className="absolute inset-[9.34%_8.33%_7.32%_8.33%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.8723 26.8723">
          <path d={svgPaths.p14009470} fill="var(--fill-0, #252525)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function InstagramIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[26.872px] bg-[#fabe06] rounded-[6.718px]">
      <div className="absolute inset-[13.51%_12.5%_11.49%_12.5%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.1542 20.1542">
          <path clipRule="evenodd" d={svgPaths.p37c42c72} fill="var(--fill-0, #252525)" fillRule="evenodd" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function LinkedInIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[32.247px]">
      <div className="absolute inset-[13.51%_12.5%_11.49%_12.5%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.1851 24.1851">
          <path clipRule="evenodd" d={svgPaths.p314f1480} fill="var(--fill-0, #252525)" fillRule="evenodd" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function YoutubeIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[32.247px]" data-name="Icon / Youtube">
      <div className="absolute inset-[20.83%_8.33%_20.78%_8.27%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.8913 18.8267">
          <path d={svgPaths.p12507e80} fill="var(--fill-0, #252525)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

export function FooterSection() {
  return (
    <motion.div 
      className="absolute left-0 top-[5640px] w-full h-[495px]" 
      data-name="Footer Section"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Main Footer */}
      <div className="absolute bg-[#fabe06] h-[409px] left-0 top-0 w-full" data-name="Footer">
        {/* Logo Section */}
        <div className="absolute bg-white h-[109px] left-[-107px] rounded-[64px] top-[55px] w-[661px]" />
        <motion.div 
          className="absolute h-[88px] left-[137px] top-[66px] w-[350px]"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="absolute capitalize font-['Poppins:SemiBold',sans-serif] leading-[26.7px] left-[110px] not-italic text-[#252525] text-[18.9px] top-[23.8px] w-[240px] whitespace-pre-wrap">
            <p className="mb-0">{`historical weediyagoda `}</p>
            <p>maha viharaya</p>
          </div>
          <div className="absolute h-[88px] left-0 top-0 w-[89px]" data-name="Adobe Express - file (5) 3">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAdobeExpressFile53} />
          </div>
        </motion.div>

        {/* Contact Info and Newsletter */}
        <motion.div 
          className="absolute content-stretch flex flex-col gap-[34.3px] items-start left-[137px] top-[201px] w-[548px]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="h-[69px] relative shrink-0 w-[249px]">
            {/* Phone */}
            <div className="absolute content-stretch flex items-center left-0 top-0">
              <div className="h-[25.2px] relative shrink-0 w-[204px]">
                <div className="absolute h-[25.2px] left-0 top-0 w-[204px]">
                  <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[normal] left-[37.8px] not-italic text-[#252525] text-[16.5px] top-0 whitespace-nowrap">Call: 04 226 24456</p>
                  <PhoneIcon />
                </div>
              </div>
            </div>
            {/* Email */}
            <div className="absolute h-[25.2px] left-0 top-[44px] w-[249px]">
              <MailIcon />
              <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[normal] left-[37.8px] not-italic text-[#252525] text-[16.5px] top-0 whitespace-nowrap">Info@wisdomclean.com.au</p>
            </div>
          </div>
          {/* Newsletter Text */}
          <div className="font-['Quicksand:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#252525] text-[17.7px] w-[548px] whitespace-pre-wrap">
            <p className="mb-0">{`Join our newsletter to stay up to date on `}</p>
            <p>features and releases.</p>
          </div>
        </motion.div>

        {/* Navigation Links */}
        <motion.div 
          className="absolute content-stretch flex gap-[134px] items-start left-[729px] top-[98px]"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Quick Links Column 1 */}
          <div className="content-stretch flex flex-col gap-[39.8px] items-start leading-[1.5] relative shrink-0 text-[#252525] w-[141px]">
            <p className="font-['Poppins:SemiBold',sans-serif] min-w-full not-italic relative shrink-0 text-[21.3px] w-[min-content]">Quick Links</p>
            <div className="content-stretch flex flex-col font-['Quicksand:SemiBold',sans-serif] font-semibold gap-[30px] items-start relative shrink-0 text-[16.4px] w-[80px]">
              <p className="h-[11.8px] relative shrink-0 w-full">Home</p>
              <p className="h-[11.8px] relative shrink-0 w-full">About</p>
              <p className="h-[11.8px] relative shrink-0 w-full">History</p>
              <p className="h-[11.8px] relative shrink-0 w-full">Dhamma</p>
            </div>
          </div>

          {/* Quick Links Column 2 */}
          <div className="content-stretch flex flex-col gap-[39.8px] items-start leading-[1.5] relative shrink-0 text-[#252525] w-[141px]">
            <p className="font-['Poppins:SemiBold',sans-serif] min-w-full not-italic relative shrink-0 text-[21.5px] w-[min-content] whitespace-pre-wrap">{`    `}</p>
            <div className="content-stretch flex flex-col font-['Quicksand:Medium',sans-serif] font-medium gap-[30px] items-start relative shrink-0 text-[16.4px] w-[80px]">
              <p className="relative shrink-0 whitespace-nowrap">Gallery</p>
              <p className="relative shrink-0 w-[96px]">Events</p>
              <p className="relative shrink-0 w-[107px]">Contact Us</p>
            </div>
          </div>

          {/* Follow Us Column */}
          <div className="content-stretch flex flex-col gap-[33.3px] items-start relative shrink-0 w-[122.5px]">
            <p className="font-['Poppins:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#252525] text-[21.3px] w-full">Follow Us</p>
            <div className="content-stretch flex flex-col gap-[17.2px] items-start relative shrink-0 w-full">
              {/* Facebook */}
              <div className="content-stretch flex gap-[6.4px] items-center relative shrink-0 w-full">
                <FacebookIcon />
                <p className="font-['Quicksand:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#252525] text-[16.4px] whitespace-nowrap">Facebook</p>
              </div>
              {/* Instagram */}
              <div className="content-stretch flex gap-[8.6px] items-center relative shrink-0 w-full">
                <InstagramIcon />
                <p className="font-['Quicksand:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#252525] text-[16.4px] whitespace-nowrap">Instagram</p>
              </div>
              {/* LinkedIn */}
              <div className="content-stretch flex gap-[6.4px] items-center relative shrink-0">
                <LinkedInIcon />
                <p className="font-['Quicksand:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#252525] text-[16.4px] whitespace-nowrap">LinkedIn</p>
              </div>
              {/* Youtube */}
              <div className="content-stretch flex gap-[6.4px] items-center relative shrink-0">
                <YoutubeIcon />
                <p className="font-['Quicksand:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#252525] text-[16.4px] whitespace-nowrap">Youtube</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Black Bar */}
      <div className="-translate-x-1/2 absolute bg-black font-['Poppins:Medium',sans-serif] h-[86px] leading-[1.5] left-1/2 not-italic text-[16px] text-white top-[409px] w-full whitespace-nowrap" data-name="Row">
        <p className="absolute left-[131.5px] top-[31px]">© 2026 Weediyagoda Maha Viharaya.</p>
        <div className="absolute content-stretch flex gap-[22.5px] items-start left-[1123px] top-[31px] underline" data-name="Footer Links">
          <p className="[text-decoration-skip-ink:none] decoration-solid relative shrink-0">Privacy Policy</p>
          <p className="[text-decoration-skip-ink:none] decoration-solid relative shrink-0">Terms of Service</p>
        </div>
      </div>
    </motion.div>
  );
}