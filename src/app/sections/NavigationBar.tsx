import { motion } from "motion/react";
import { Link } from "react-router";
import { HeroButton } from "../components/Button";
import { Logo } from "../components/Logo";

function NavigationMenu() {
  const menuItems = [
    { text: "Home", bold: true, link: "/" },
    { text: "About", bold: false, link: "/about" },
    { text: "History", bold: false, link: "/" },
    { text: "Dhamma", bold: false, width: "w-[88px]", link: "/" },
    { text: "Gallery", bold: false, width: "w-[65px]", link: "/" },
    { text: "Events", bold: false, width: "w-[65px]", link: "/" },
    { text: "Contacts", bold: false, link: "/" },
  ];

  return (
    <div className="absolute content-stretch flex gap-[52px] items-center leading-[normal] left-[3px] not-italic text-[18px] text-black top-0">
      {menuItems.map((item, index) => (
        <Link key={item.text} to={item.link} className="no-underline">
          <motion.p
            className={`${item.bold ? "font-['Poppins:Bold',sans-serif]" : "font-['Poppins:Medium',sans-serif]"} relative shrink-0 ${item.width || ""} ${item.width ? "whitespace-pre-wrap" : ""} text-black`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 + index * 0.1, ease: "easeOut" }}
            whileHover={{ scale: 1.1, color: "#fabe06" }}
          >
            {item.text}
          </motion.p>
        </Link>
      ))}
    </div>
  );
}

export function NavigationBar() {
  return (
    <>
      <motion.div
        className="absolute h-[67px] left-0 top-[40px] w-full z-40"
        initial={{ y: -67, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
      >
        <div className="absolute bg-[#fabe06] h-[67px] left-0 top-0 w-full" />
        <motion.div 
          className="-translate-y-1/2 absolute content-stretch flex items-center justify-end left-[1286px] top-[calc(50%+0.5px)] w-[116px]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <HeroButton>Read More</HeroButton>
        </motion.div>
      </motion.div>
      <motion.div 
        className="-translate-x-1/2 absolute h-[29px] left-1/2 top-[61px] w-[635px] z-50"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3, type: "spring", bounce: 0.3 }}
      >
        <Logo />
        <NavigationMenu />
        <div className="absolute h-0 left-0 top-[29px] w-[52px]">
          <div className="absolute inset-[-2.4px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 65 3">
              <line id="Line 21" stroke="var(--stroke-0, black)" strokeWidth="2.4" x2="65" y1="1.5" y2="1.5" />
            </svg>
          </div>
        </div>
      </motion.div>
    </>
  );
}