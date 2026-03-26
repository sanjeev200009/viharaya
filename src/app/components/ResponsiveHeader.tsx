import { motion } from "motion/react";
import { Link, useLocation } from "react-router";
import { MobileMenu, MobileMenuButton } from "./MobileMenu";
import { useState } from "react";
import svgPaths from "../../imports/svg-poqfgv67rt";
import imgAdobeExpressFile52 from "figma:asset/1b8d9d0d2f2f2625d29cfa46427a35ebe03594b6.png";

function PhoneIcon() {
  return (
    <div className="relative size-[16px] md:size-[20px]" data-name="phone">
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
    <div className="relative size-[16px] md:size-[20px]" data-name="mail-01">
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
    { text: "Home", link: "/" },
    { text: "About", link: "/about" },
    { text: "Dhamma", link: "/" },
    { text: "Gallery", link: "/gallery" },
    { text: "Events", link: "/" },
    { text: "Contacts", link: "/" },
  ];

  const getActiveIndex = () => {
    const index = menuItems.findIndex(item => item.link === location.pathname);
    return index !== -1 ? index : 0;
  };

  const underlineWidth = 60;

  return (
    <div className="relative">
      <div className="flex gap-4 md:gap-8 lg:gap-[52px] items-center">
        {menuItems.map((item, index) => {
          const isActive = item.link === location.pathname;
          return (
            <Link key={item.text} to={item.link} className="no-underline">
              <motion.p
                className={`${isActive ? "font-['Poppins:Bold',sans-serif]" : "font-['Poppins:Medium',sans-serif]"} text-black text-[14px] md:text-[16px] lg:text-[18px] m-0`}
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
      {/* Underline for active item */}
      <div 
        className="absolute -bottom-2 h-0.5 bg-black transition-all duration-300" 
        style={{ 
          left: `${getActiveIndex() * (100 / menuItems.length)}%`, 
          width: `${100 / menuItems.length}%` 
        }}
      />
    </div>
  );
}

function TopBar() {
  return (
    <motion.div
      className="bg-black h-[32px] md:h-[40px] w-full relative hidden md:block"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-[1536px] mx-auto px-4 md:px-8 h-full relative">
        <motion.div
          className="absolute left-4 md:left-8 lg:left-[286px] top-1/2 -translate-y-1/2 flex items-center gap-4 md:gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="flex items-center gap-2">
            <PhoneIcon />
            <p className="font-['Poppins:SemiBold',sans-serif] text-[10px] md:text-[11px] text-white whitespace-nowrap">
              Call: 04 226 24456
            </p>
          </div>
          
          <div className="h-4 w-px bg-gray-600" />
          
          <div className="flex items-center gap-2">
            <MailIcon />
            <p className="font-['Poppins:SemiBold',sans-serif] text-[10px] md:text-[11px] text-white whitespace-nowrap hidden lg:block">
              Info@wisdomclean.com.au
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function NavigationBar() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <motion.div
        className="h-[60px] md:h-[67px] w-full relative bg-[#fabe06]"
        initial={{ y: -67, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
      >
        <div className="max-w-[1536px] mx-auto px-4 md:px-8 h-full relative flex items-center justify-between">
          {/* Logo - Clickable */}
          <Link to="/" className="relative z-10">
            <motion.div
              className="h-[80px] w-[80px] md:h-[100px] md:w-[100px] lg:h-[114px] lg:w-[115px] cursor-pointer"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4, type: "spring", bounce: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <img 
                alt="Weediyagoda Maha Viharaya Logo" 
                className="w-full h-full object-contain pointer-events-none" 
                src={imgAdobeExpressFile52} 
              />
            </motion.div>
          </Link>
          
          {/* Desktop Navigation */}
          <motion.div
            className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3, type: "spring", bounce: 0.3 }}
          >
            <NavigationMenu />
          </motion.div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <MobileMenuButton onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} />
          </div>
        </div>
      </motion.div>
      
      {/* Mobile Menu */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}

export function ResponsiveHeader() {
  return (
    <>
      <TopBar />
      <NavigationBar />
    </>
  );
}
