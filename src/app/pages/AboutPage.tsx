import { ResponsiveHeader } from "../components/ResponsiveHeader";
import { ResponsiveFooter } from "../components/ResponsiveFooter";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { motion } from "motion/react";
import { Link } from "react-router";
import { HeroButton } from "../components/Button";
import { SocialIcons } from "../components/SocialIcons";
import svgPaths from "../../imports/svg-jcrv3vkv8g";
import imgFrame44255 from "figma:asset/b5858aa14e17920964df25bd0c270bca3579dfe7.png";
import imgDharma1 from "figma:asset/f2595854f9380063d60a82ab9dbaee2d771e8440.png";
import imgRectangle24003 from "figma:asset/2150fc621082f4c5dd934465bd2007ca71abb6a6.png";
import imgRectangle24004 from "figma:asset/242351fb1508c31a2aaf253a83d9b8b34cbc78a7.png";
import imgFrame4449161 from "figma:asset/1140b71ca86cc2b817dd2dfbf0e1af361f5751f2.png";
import imgAdobeExpressFile52 from "figma:asset/1b8d9d0d2f2f2625d29cfa46427a35ebe03594b6.png";
import imgFrame4449167 from "figma:asset/50d4b9095d7c654d3a815ef6d01a45c04d8ca2da.png";
import imgFrame4449183 from "figma:asset/1140b71ca86cc2b817dd2dfbf0e1af361f5751f2.png";
import imgFrame4449184 from "figma:asset/1ccf83be7583924fae1f0e7efda755406df7f4f2.png";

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

function NavigationArrows() {
  return (
    <div className="content-stretch flex gap-[18px] items-center">
      <button className="content-stretch flex items-center px-[1.425px] py-[5.7px] relative rounded-[23.512px] shrink-0 size-[47.025px] border-[2.85px] border-[rgba(21,23,23,0.6)] border-solid bg-transparent cursor-pointer hover:bg-gray-100 transition-colors">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.1997 34.1997">
          <path d={svgPaths.p1a08500} stroke="#151717" strokeOpacity="0.6" strokeWidth="2.84998" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button className="content-stretch flex items-center px-[4.275px] py-[5.7px] relative rounded-[22.087px] shrink-0 size-[44.175px] border-[#151717] border-[2.85px] border-solid bg-transparent cursor-pointer hover:bg-gray-100 transition-colors">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.1997 34.1997">
          <path d={svgPaths.p1271ad80} stroke="#151717" strokeWidth="2.84998" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}

function NavigationMenu() {
  const menuItems = [
    { text: "Home", bold: false, link: "/" },
    { text: "About", bold: true, link: "/about" },
    { text: "Dhamma", bold: false, width: "w-[88px]", link: "/" },
    { text: "Gallery", bold: false, width: "w-[65px]", link: "/" },
    { text: "Events", bold: false, width: "w-[65px]", link: "/" },
    { text: "Contacts", bold: false, link: "/" },
  ];

  return (
    <div className="absolute content-stretch flex gap-[52px] items-center leading-[normal] left-0 not-italic text-[18px] text-black top-0">
      {menuItems.map((item, index) => (
        <Link key={item.text} to={item.link} className="no-underline">
          <motion.p
            className={`${item.bold ? "font-['Poppins:Bold',sans-serif]" : "font-['Poppins:Medium',sans-serif]"} relative shrink-0 ${item.width || ""} text-black`}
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

function TopBar() {
  return (
    <motion.div
      className="bg-black h-[50px] w-full relative"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        className="absolute h-[29.064px] left-[358px] top-[10px] w-[438px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="absolute h-[20px] left-0 top-[4.53px] w-[162px]">
          <div className="absolute h-[20px] left-0 top-0 w-[162px]">
            <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[normal] left-[30px] not-italic text-[14px] text-white top-0 whitespace-nowrap">Call: 04 226 24456</p>
            <PhoneIcon />
          </div>
        </div>
        <div className="absolute flex h-[29.064px] items-center justify-center left-[201px] top-0 w-0">
          <div className="flex-none rotate-90">
            <div className="h-0 relative w-[29.064px]">
              <div className="absolute inset-[-2px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.0639 2">
                  <line stroke="#6C6C6C" strokeDasharray="4 4" strokeWidth="2" x2="29.0639" y1="1" y2="1" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute h-[20px] left-[240px] top-[4.53px] w-[198px]">
          <MailIcon />
          <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[normal] left-[30px] not-italic text-[14px] text-white top-0 whitespace-nowrap">Info@wisdomclean.com.au</p>
        </div>
      </motion.div>
      <div className="absolute content-stretch flex gap-[10.667px] items-center left-[1618px] top-[13px]">
        <SocialIcons />
      </div>
    </motion.div>
  );
}

function NavigationBar() {
  return (
    <motion.div
      className="h-[84px] w-full relative bg-[#fabe06]"
      initial={{ y: -84, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
    >
      <motion.div
        className="-translate-y-1/2 absolute content-stretch flex items-center justify-end left-[1607px] top-[calc(50%+0.5px)] w-[145px]"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <HeroButton>Read More</HeroButton>
      </motion.div>
      
      {/* Logo - Clickable */}
      <Link to="/" className="absolute left-[167px] top-[50%] -translate-y-1/2">
        <motion.div
          className="h-[142px] w-[144px] cursor-pointer"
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
        className="-translate-x-1/2 -translate-y-1/2 absolute h-[36px] left-[calc(50%+0.5px)] top-1/2 w-[673px]"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3, type: "spring", bounce: 0.3 }}
      >
        <NavigationMenu />
        <div className="absolute h-0 left-[102px] top-[36px] w-[65px]">
          <div className="absolute inset-[-3px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 65 3">
              <line stroke="black" strokeWidth="3" x2="65" y1="1.5" y2="1.5" />
            </svg>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function HeroSection() {
  return (
    <motion.div
      className="relative h-[447px] w-full overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.4 }}
    >
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 1920 447\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(-134 -33.221 145.5 -200.74 1340 332.21)\\'><stop stop-color=\\'rgba(255,227,141,1)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(255,238,188,1)\\' offset=\\'0.5\\'/><stop stop-color=\\'rgba(255,250,234,1)\\' offset=\\'1\\'/></radialGradient></defs></svg>'), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} />
        <div className="absolute inset-0 opacity-10 overflow-hidden">
          <img alt="" className="absolute h-full left-0 object-cover top-0 w-full" src={imgFrame44255} />
        </div>
      </div>
      <motion.p
        className="-translate-x-1/2 -translate-y-1/2 absolute capitalize font-['Poppins:SemiBold',sans-serif] leading-[81.287px] left-1/2 not-italic text-[#252525] text-[60px] text-center top-1/2 w-[994px]"
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        About Page
      </motion.p>
      <motion.div
        className="absolute left-[910px] size-[100px] top-[91px]"
        data-name="dharma 1"
        initial={{ opacity: 0, rotate: -180, scale: 0 }}
        whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 1, delay: 0.2, type: "spring", bounce: 0.4 }}
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDharma1} />
      </motion.div>
    </motion.div>
  );
}

function GallerySection1() {
  return (
    <motion.div
      className="relative w-full py-20"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-[1920px] mx-auto px-[49px] relative">
        <div className="flex justify-between items-start mb-12">
          <motion.p
            className="capitalize font-['Poppins:SemiBold',sans-serif] leading-[normal] not-italic text-[#252525] text-[46px] tracking-[-1.38px] w-[1004px]"
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            History of Weediyagoda Sri Natha Dewalaya
          </motion.p>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <NavigationArrows />
          </motion.div>
        </div>

        <div className="relative border-3 border-[#fabe06] border-solid rounded-[60px] p-12 min-h-[951px]">
          {/* 4 Images */}
          <div className="flex justify-center gap-[31.89px] mb-8">
            {[
              { src: imgRectangle24003, hasBorderLeft: true },
              { src: imgRectangle24004, hasBorderLeft: false },
              { src: imgRectangle24003, hasBorderLeft: true },
              { src: imgRectangle24004, hasBorderLeft: false },
            ].map((img, index) => (
              <motion.div
                key={index}
                className="h-[501.082px] pointer-events-none rounded-[26.373px] w-[387.679px] relative"
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.2 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[26.373px] size-full" src={img.src} />
                <div aria-hidden="true" className={`absolute border-b-[5.619px] ${img.hasBorderLeft ? 'border-l-[5.619px]' : ''} border-solid border-t-[5.619px] border-white inset-0 rounded-[26.373px] shadow-[0px_5.619px_16.857px_0px_rgba(0,0,0,0.25)]`} />
              </motion.div>
            ))}
          </div>

          <motion.p
            className="capitalize font-['Poppins:SemiBold',sans-serif] leading-[normal] text-center not-italic text-[#252525] text-[32px] tracking-[-0.96px] mb-6"
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Weediyagoda Sri Natha Dewalaya
          </motion.p>

          <motion.div
            className="font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[38px] text-[#252525] text-[18px] text-justify max-w-[1585px] mx-auto whitespace-pre-wrap"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <p className="mb-4">Corem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellus.</p>
            <p className="mb-4">Curabitur tempor quis eros tempus lacinia. Nam bibendum pellentesque quam a convallis. Sed ut vulputate nisi. Integer in felis sed leo vestibulum venenatis. Suspendisse quis arcu sem. Aenean feugiat ex eu vestibulum vestibulum. Morbi a eleifend magna. Nam metus lacus, porttitor eu mauris a, blandit ultrices nibh. Mauris sit amet magna non ligula vestibulum eleifend. Nulla varius volutpat turpis sed lacinia. Nam eget mi in purus lobortis eleifend. Sed nec ante dictum sem condimentum ullamcorper quis venenatis nisi. Proin vitae facilisis nisi, ac posuere leo.</p>
            <p className="mb-4">Nam pulvinar blandit velit, id condimentum diam faucibus at. Aliquam lacus nisi, sollicitudin at nisi nec, fermentum congue felis. Quisque mauris dolor, fringilla sed tincidunt ac, finibus non odio. Sed vitae mauris nec ante pretium finibus. Donec nisl neque, pharetra ac elit eu, faucibus aliquam ligula. Nullam dictum, tellus tincidunt tempor laoreet, nibh elit sollicitudin felis, eget feugiat sapien diam nec nisl. Aenean gravida turpis nisi, consequat dictum risus dapibus a. Duis felis ante, varius in neque eu, tempor suscipit sem. Maecenas ullamcorper gravida sem sit amet cursus. Etiam pulvinar purus vitae justo pharetra consequat. Mauris id mi ut arcu feugiat maximus. Mauris consequat tellus id tempus aliquet.</p>
            <p className="mb-4">Vestibulum dictum ultrices elit a luctus. Sed in ante ut leo congue posuere at sit amet ligula. Pellentesque eget augue nec nisl sodales blandit sed et sem. Aenean quis finibus arcu, in hendrerit purus. Praesent ac aliquet lorem. Morbi feugiat aliquam ligula, et vestibulum ligula hendrerit vitae. Sed ex lorem, pulvinar sed auctor sit amet, molestie a nibh. Ut euismod nisl arcu, sed placerat nulla volutpat aliquet. Ut id convallis nisl. Ut mauris leo, lacinia sed elit id, sagittis rhoncus odio. Pellentesque sapien libero, lobortis a placerat et, malesuada sit amet dui. Nam sem sapien, congue eu rutrum nec, pellentesque eget ligula.</p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

function ChiefIncumbentSection() {
  return (
    <motion.div
      className="relative w-full h-[794px]"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Left Image */}
      <motion.div
        className="-translate-x-1/2 absolute h-[562px] rounded-[32.108px] shadow-[0px_3.444px_6.887px_0px_rgba(0,0,0,0.25)] top-[116px] w-[504px] left-[calc(50%-538px)] group cursor-pointer overflow-hidden"
        initial={{ opacity: 0, scale: 0.9, x: -50 }}
        whileInView={{ opacity: 1, scale: 1, x: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        whileHover={{ scale: 1.02 }}
      >
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32.108px]">
          <div className="absolute bg-white inset-0 rounded-[32.108px]" />
          <div className="absolute inset-0 overflow-hidden rounded-[32.108px]">
            <img alt="" className="absolute h-[134.45%] left-0 max-w-none top-[-0.07%] w-full object-cover" src={imgFrame4449167} />
          </div>
        </div>
        
        {/* Dark Overlay */}
        <div className="absolute bg-[rgba(0,0,0,0.7)] h-[562px] left-0 rounded-[32.11px] top-0 w-[504px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Content Container - Slides from bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-full group-hover:translate-y-0 transition-all duration-700 ease-out">
          <p className="font-['Times_New_Roman:Bold',sans-serif] leading-[normal] not-italic text-[#fabe06] text-[22px] text-center tracking-[-0.66px] mb-4">
            Chief Incumbent (Viharadhipati) of the historic Weediyagoda Raja Maha Viharaya
          </p>
          <p className="font-['Poppins:SemiBold',sans-serif] leading-[34px] not-italic text-[26px] text-center text-white tracking-[-0.78px] mb-6">
            Most Ven. Professor Damminda Mahathero
          </p>
          
          <div className="flex justify-center">
            <motion.div
              className="bg-[#fabe06] content-stretch flex h-[47.665px] items-center justify-center px-[28.837px] py-[13.457px] relative rounded-[26.48px] shrink-0 w-[158px] cursor-pointer"
              whileHover={{ scale: 1.05, boxShadow: "0px 8px 20px rgba(250, 190, 6, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[15.752px] text-black tracking-[0.315px] whitespace-nowrap">Read More</p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Center Image */}
      <motion.div
        className="-translate-x-1/2 absolute h-[562px] left-[calc(50%+2px)] rounded-[32.108px] shadow-[0px_3.444px_6.887px_0px_rgba(0,0,0,0.25)] top-[116px] w-[504px] group cursor-pointer overflow-hidden"
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        whileHover={{ scale: 1.02 }}
      >
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32.108px]">
          <div className="absolute bg-white inset-0 rounded-[32.108px]" />
          <div className="absolute inset-0 overflow-hidden rounded-[32.108px]">
            <img alt="" className="absolute h-[134.52%] left-[0.03%] max-w-none top-[-22.42%] w-full object-cover" src={imgFrame4449183} />
          </div>
        </div>
        
        {/* Dark Overlay */}
        <div className="absolute bg-[rgba(0,0,0,0.7)] h-[562px] left-0 rounded-[32.11px] top-0 w-[504px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Content Container - Slides from bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-full group-hover:translate-y-0 transition-all duration-700 ease-out">
          <p className="font-['Times_New_Roman:Bold',sans-serif] leading-[normal] not-italic text-[#fabe06] text-[22px] text-center tracking-[-0.66px] mb-4">
            Chief Incumbent (Viharadhipati) of the historic Weediyagoda Raja Maha Viharaya
          </p>
          <p className="font-['Poppins:SemiBold',sans-serif] leading-[34px] not-italic text-[26px] text-center text-white tracking-[-0.78px] mb-6">
            Most Ven. Professor Damminda Mahathero
          </p>
          
          <div className="flex justify-center">
            <motion.div
              className="bg-[#fabe06] content-stretch flex h-[47.665px] items-center justify-center px-[28.837px] py-[13.457px] relative rounded-[26.48px] shrink-0 w-[158px] cursor-pointer"
              whileHover={{ scale: 1.05, boxShadow: "0px 8px 20px rgba(250, 190, 6, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[15.752px] text-black tracking-[0.315px] whitespace-nowrap">Read More</p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Right Image */}
      <motion.div
        className="-translate-x-1/2 absolute h-[562px] rounded-[32.108px] shadow-[0px_3.444px_6.887px_0px_rgba(0,0,0,0.25)] top-[116px] w-[504px] left-[calc(50%+542px)] group cursor-pointer overflow-hidden"
        initial={{ opacity: 0, scale: 0.9, x: 50 }}
        whileInView={{ opacity: 1, scale: 1, x: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        whileHover={{ scale: 1.02 }}
      >
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32.108px]">
          <div className="absolute bg-white inset-0 rounded-[32.108px]" />
          <div className="absolute inset-0 overflow-hidden rounded-[32.108px]">
            <img alt="" className="absolute h-[119.57%] left-[-0.06%] max-w-none top-[-5.2%] w-full object-cover" src={imgFrame4449184} />
          </div>
        </div>
        
        {/* Dark Overlay */}
        <div className="absolute bg-[rgba(0,0,0,0.7)] h-[562px] left-0 rounded-[32.11px] top-0 w-[504px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Content Container - Slides from bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-full group-hover:translate-y-0 transition-all duration-700 ease-out">
          <p className="font-['Times_New_Roman:Bold',sans-serif] leading-[normal] not-italic text-[#fabe06] text-[22px] text-center tracking-[-0.66px] mb-4">
            Chief Incumbent (Viharadhipati) of the historic Weediyagoda Raja Maha Viharaya
          </p>
          <p className="font-['Poppins:SemiBold',sans-serif] leading-[34px] not-italic text-[26px] text-center text-white tracking-[-0.78px] mb-6">
            Most Ven. Professor Damminda Mahathero
          </p>
          
          <div className="flex justify-center">
            <motion.div
              className="bg-[#fabe06] content-stretch flex h-[47.665px] items-center justify-center px-[28.837px] py-[13.457px] relative rounded-[26.48px] shrink-0 w-[158px] cursor-pointer"
              whileHover={{ scale: 1.05, boxShadow: "0px 8px 20px rgba(250, 190, 6, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[15.752px] text-black tracking-[0.315px] whitespace-nowrap">Read More</p>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function GallerySection2() {
  return (
    <motion.div
      className="relative w-full py-20"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-[1920px] mx-auto px-[49px] relative">
        <div className="flex justify-between items-start mb-12">
          <motion.p
            className="capitalize font-['Poppins:SemiBold',sans-serif] leading-[normal] not-italic text-[#252525] text-[46px] tracking-[-1.38px] w-[1294px]"
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            History of Weediyagoda Raja Maha Viharaya
          </motion.p>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <NavigationArrows />
          </motion.div>
        </div>

        <div className="relative border-3 border-[#fabe06] border-solid rounded-[60px] p-12 min-h-[951px]">
          <div className="flex justify-center gap-[31.89px] mb-8">
            {[
              { src: imgRectangle24003, hasBorderLeft: true },
              { src: imgRectangle24004, hasBorderLeft: false },
              { src: imgRectangle24003, hasBorderLeft: true },
              { src: imgRectangle24004, hasBorderLeft: false },
            ].map((img, index) => (
              <motion.div
                key={index}
                className="h-[501.082px] pointer-events-none rounded-[26.373px] w-[387.679px] relative"
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.2 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[26.373px] size-full" src={img.src} />
                <div aria-hidden="true" className={`absolute border-b-[5.619px] ${img.hasBorderLeft ? 'border-l-[5.619px]' : ''} border-solid border-t-[5.619px] border-white inset-0 rounded-[26.373px] shadow-[0px_5.619px_16.857px_0px_rgba(0,0,0,0.25)]`} />
              </motion.div>
            ))}
          </div>

          <motion.p
            className="capitalize font-['Poppins:SemiBold',sans-serif] leading-[normal] text-center not-italic text-[#252525] text-[32px] tracking-[-0.96px] mb-6"
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Weediyagoda Sri Natha Dewalaya
          </motion.p>

          <motion.div
            className="font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[38px] text-[#252525] text-[18px] text-justify max-w-[1585px] mx-auto whitespace-pre-wrap"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <p className="mb-4">Corem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellus.</p>
            <p className="mb-4">Curabitur tempor quis eros tempus lacinia. Nam bibendum pellentesque quam a convallis. Sed ut vulputate nisi. Integer in felis sed leo vestibulum venenatis. Suspendisse quis arcu sem. Aenean feugiat ex eu vestibulum vestibulum. Morbi a eleifend magna. Nam metus lacus, porttitor eu mauris a, blandit ultrices nibh. Mauris sit amet magna non ligula vestibulum eleifend. Nulla varius volutpat turpis sed lacinia. Nam eget mi in purus lobortis eleifend. Sed nec ante dictum sem condimentum ullamcorper quis venenatis nisi. Proin vitae facilisis nisi, ac posuere leo.</p>
            <p className="mb-4">Nam pulvinar blandit velit, id condimentum diam faucibus at. Aliquam lacus nisi, sollicitudin at nisi nec, fermentum congue felis. Quisque mauris dolor, fringilla sed tincidunt ac, finibus non odio. Sed vitae mauris nec ante pretium finibus. Donec nisl neque, pharetra ac elit eu, faucibus aliquam ligula. Nullam dictum, tellus tincidunt tempor laoreet, nibh elit sollicitudin felis, eget feugiat sapien diam nec nisl. Aenean gravida turpis nisi, consequat dictum risus dapibus a. Duis felis ante, varius in neque eu, tempor suscipit sem. Maecenas ullamcorper gravida sem sit amet cursus. Etiam pulvinar purus vitae justo pharetra consequat. Mauris id mi ut arcu feugiat maximus. Mauris consequat tellus id tempus aliquet.</p>
            <p className="mb-4">Vestibulum dictum ultrices elit a luctus. Sed in ante ut leo congue posuere at sit amet ligula. Pellentesque eget augue nec nisl sodales blandit sed et sem. Aenean quis finibus arcu, in hendrerit purus. Praesent ac aliquet lorem. Morbi feugiat aliquam ligula, et vestibulum ligula hendrerit vitae. Sed ex lorem, pulvinar sed auctor sit amet, molestie a nibh. Ut euismod nisl arcu, sed placerat nulla volutpat aliquet. Ut id convallis nisl. Ut mauris leo, lacinia sed elit id, sagittis rhoncus odio. Pellentesque sapien libero, lobortis a placerat et, malesuada sit amet dui. Nam sem sapien, congue eu rutrum nec, pellentesque eget ligula.</p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

function DahamSchoolSection() {
  return (
    <motion.div
      className="relative w-full py-20"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-[1920px] mx-auto px-[49px] relative">
        <div className="flex justify-between items-start mb-12">
          <motion.p
            className="capitalize font-['Poppins:SemiBold',sans-serif] leading-[normal] not-italic text-[#252525] text-[46px] tracking-[-1.38px] w-[1294px]"
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Weediyagoda Daham School
          </motion.p>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <NavigationArrows />
          </motion.div>
        </div>

        <div className="relative border-3 border-[#fabe06] border-solid rounded-[60px] p-12 min-h-[951px]">
          <div className="flex justify-center gap-[31.89px] mb-8">
            {[
              { src: imgRectangle24003, hasBorderLeft: true },
              { src: imgRectangle24004, hasBorderLeft: false },
              { src: imgRectangle24003, hasBorderLeft: true },
              { src: imgRectangle24004, hasBorderLeft: false },
            ].map((img, index) => (
              <motion.div
                key={index}
                className="h-[501.082px] pointer-events-none rounded-[26.373px] w-[387.679px] relative"
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.2 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[26.373px] size-full" src={img.src} />
                <div aria-hidden="true" className={`absolute border-b-[5.619px] ${img.hasBorderLeft ? 'border-l-[5.619px]' : ''} border-solid border-t-[5.619px] border-white inset-0 rounded-[26.373px] shadow-[0px_5.619px_16.857px_0px_rgba(0,0,0,0.25)]`} />
              </motion.div>
            ))}
          </div>

          <motion.p
            className="capitalize font-['Poppins:SemiBold',sans-serif] leading-[normal] text-center not-italic text-[#252525] text-[32px] tracking-[-0.96px] mb-6"
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Weediyagoda Sri Natha Dewalaya
          </motion.p>

          <motion.div
            className="font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[38px] text-[#252525] text-[18px] text-justify max-w-[1585px] mx-auto whitespace-pre-wrap"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <p className="mb-4">Corem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellus.</p>
            <p className="mb-4">Curabitur tempor quis eros tempus lacinia. Nam bibendum pellentesque quam a convallis. Sed ut vulputate nisi. Integer in felis sed leo vestibulum venenatis. Suspendisse quis arcu sem. Aenean feugiat ex eu vestibulum vestibulum. Morbi a eleifend magna. Nam metus lacus, porttitor eu mauris a, blandit ultrices nibh. Mauris sit amet magna non ligula vestibulum eleifend. Nulla varius volutpat turpis sed lacinia. Nam eget mi in purus lobortis eleifend. Sed nec ante dictum sem condimentum ullamcorper quis venenatis nisi. Proin vitae facilisis nisi, ac posuere leo.</p>
            <p className="mb-4">Nam pulvinar blandit velit, id condimentum diam faucibus at. Aliquam lacus nisi, sollicitudin at nisi nec, fermentum congue felis. Quisque mauris dolor, fringilla sed tincidunt ac, finibus non odio. Sed vitae mauris nec ante pretium finibus. Donec nisl neque, pharetra ac elit eu, faucibus aliquam ligula. Nullam dictum, tellus tincidunt tempor laoreet, nibh elit sollicitudin felis, eget feugiat sapien diam nec nisl. Aenean gravida turpis nisi, consequat dictum risus dapibus a. Duis felis ante, varius in neque eu, tempor suscipit sem. Maecenas ullamcorper gravida sem sit amet cursus. Etiam pulvinar purus vitae justo pharetra consequat. Mauris id mi ut arcu feugiat maximus. Mauris consequat tellus id tempus aliquet.</p>
            <p className="mb-4">Vestibulum dictum ultrices elit a luctus. Sed in ante ut leo congue posuere at sit amet ligula. Pellentesque eget augue nec nisl sodales blandit sed et sem. Aenean quis finibus arcu, in hendrerit purus. Praesent ac aliquet lorem. Morbi feugiat aliquam ligula, et vestibulum ligula hendrerit vitae. Sed ex lorem, pulvinar sed auctor sit amet, molestie a nibh. Ut euismod nisl arcu, sed placerat nulla volutpat aliquet. Ut id convallis nisl. Ut mauris leo, lacinia sed elit id, sagittis rhoncus odio. Pellentesque sapien libero, lobortis a placerat et, malesuada sit amet dui. Nam sem sapien, congue eu rutrum nec, pellentesque eget ligula.</p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <div className="bg-white w-full max-w-[1536px] mx-auto relative overflow-x-hidden" data-name="About-Page">
      <ResponsiveHeader />
      <HeroSection />
      <GallerySection1 />
      <ChiefIncumbentSection />
      <GallerySection2 />
      <DahamSchoolSection />
      <ResponsiveFooter />
      <Footer />
    </div>
  );
}