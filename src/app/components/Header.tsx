import { motion } from "motion/react";
import { Link, useLocation } from "react-router";
import { HeroButton } from "./Button";
import { SocialIcons } from "./SocialIcons";
import { MobileMenu, MobileMenuButton } from "./MobileMenu";
import { useState } from "react";
import svgPaths from "../../imports/svg-poqfgv67rt";
import imgAdobeExpressFile52 from "figma:asset/1b8d9d0d2f2f2625d29cfa46427a35ebe03594b6.png";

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

function NavigationMenu() {
  const location = useLocation();
  
  const menuItems = [
    { text: "Home", link: "/", width: "" },
    { text: "About", link: "/about", width: "" },
    { text: "Dhamma", link: "/", width: "w-[88px]" },
    { text: "Gallery", link: "/gallery", width: "w-[68px]" },
    { text: "Events", link: "/", width: "w-[65px]" },
    { text: "Contacts", link: "/", width: "" },
  ];

  const getActiveIndex = () => {
    const index = menuItems.findIndex(item => item.link === location.pathname);
    return index !== -1 ? index : 0;
  };

  const getUnderlinePosition = () => {
    const activeIndex = getActiveIndex();
    // Calculate left position based on menu item index
    const positions = [0, 102, 193, 352, 481, 603]; // Approximate positions for each menu item
    const widths = [59, 65, 88, 68, 65, 85]; // Approximate widths for each menu item
    return { left: positions[activeIndex], width: widths[activeIndex] };
  };

  const underlinePos = getUnderlinePosition();

  return (
    <>
      <div className="absolute content-stretch flex gap-[52px] items-center leading-[normal] left-0 not-italic text-[18px] text-black top-0">
        {menuItems.map((item, index) => {
          const isActive = item.link === location.pathname;
          return (
            <Link key={item.text} to={item.link} className="no-underline">
              <motion.p
                className={`${isActive ? "font-['Poppins:Bold',sans-serif]" : "font-['Poppins:Medium',sans-serif]"} relative shrink-0 ${item.width} text-black`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                whileHover={{ scale: 1.1, color: "#fabe06" }}
              >
                {item.text}
              </motion.p>
            </Link>
          );
        })}
      </div>
      <div className="absolute h-0 top-[36px] transition-all duration-300" style={{ left: `${underlinePos.left}px`, width: `${underlinePos.width}px` }}>
        <div className="absolute inset-[-3px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={`0 0 ${underlinePos.width} 3`}>
            <line stroke="black" strokeWidth="3" x2={underlinePos.width} y1="1.5" y2="1.5" />
          </svg>
        </div>
      </div>
    </>
  );
}

function TopBar() {
  return (
    <motion.div
      className="bg-black h-[40px] w-full relative"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        className="absolute h-[23px] left-[286px] top-[8px] w-[350px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="absolute h-[16px] left-0 top-[3.6px] w-[130px]">
          <div className="absolute h-[16px] left-0 top-0 w-[130px]">
            <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[normal] left-[24px] not-italic text-[11px] text-white top-0 whitespace-nowrap">Call: 04 226 24456</p>
            <PhoneIcon />
          </div>
        </div>
        <div className="absolute flex h-[23px] items-center justify-center left-[161px] top-0 w-0">
          <div className="flex-none rotate-90">
            <div className="h-0 relative w-[23px]">
              <div className="absolute inset-[-1.6px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.0639 2">
                  <line stroke="#6C6C6C" strokeDasharray="4 4" strokeWidth="2" x2="29.0639" y1="1" y2="1" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute h-[16px] left-[192px] top-[3.6px] w-[158px]">
          <MailIcon />
          <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[normal] left-[24px] not-italic text-[11px] text-white top-0 whitespace-nowrap">Info@wisdomclean.com.au</p>
        </div>
      </motion.div>
      <div className="absolute content-stretch flex gap-[8.5px] items-center left-[1294px] top-[10px]">
        <SocialIcons />
      </div>
    </motion.div>
  );
}

function NavigationBar() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.div
      className="h-[67px] w-full relative bg-[#fabe06]"
      initial={{ y: -67, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
    >
      <motion.div
        className="-translate-y-1/2 absolute content-stretch flex items-center justify-end left-[1286px] top-[calc(50%+0.4px)] w-[116px]"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <HeroButton>Read More</HeroButton>
      </motion.div>
      
      {/* Logo - Clickable */}
      <Link to="/" className="absolute left-[134px] top-[50%] -translate-y-1/2">
        <motion.div
          className="h-[114px] w-[115px] cursor-pointer"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, type: "spring", bounce: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <img alt="Weediyagoda Maha Viharaya Logo" className="w-full h-full object-contain pointer-events-none" src={imgAdobeExpressFile52} />
        </motion.div>
      </Link>
      
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2 absolute h-[29px] left-[calc(50%+0.4px)] top-1/2 w-[538px]"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3, type: "spring", bounce: 0.3 }}
      >
        <NavigationMenu />
      </motion.div>

      {/* Mobile Menu Button */}
      <MobileMenuButton onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} />
      
      {/* Mobile Menu */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setMobileMenuOpen(false)}>
        <NavigationMenu />
      </MobileMenu>
    </motion.div>
  );
}

export function Header() {
  return (
    <>
      <TopBar />
      <NavigationBar />
    </>
  );
}