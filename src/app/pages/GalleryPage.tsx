import { motion } from "motion/react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import svgPaths from "../../imports/svg-poqfgv67rt";
import imgFrame44255 from "figma:asset/b5858aa14e17920964df25bd0c270bca3579dfe7.png";
import imgDharma1 from "figma:asset/f2595854f9380063d60a82ab9dbaee2d771e8440.png";
import imgImage from "figma:asset/7bc77f0963e210ae924170d629c6018cc487928a.png";
import imgImage1 from "figma:asset/ae01f2aac1e1c0db021084f27d68cda07ce93d55.png";
import imgImage2 from "figma:asset/053b20978925301fa3fca435b688d0ad6798a490.png";
import imgImage3 from "figma:asset/ead36c7b8ccf43c1a434fdd2097adf0cd4a17f28.png";
import imgImage4 from "figma:asset/3572738696a0bdbb711b7b92c4da77f503f5225d.png";
import imgImage5 from "figma:asset/7f010cde639429d40d4b766a96bac4ebcce3a767.png";
import imgImage6 from "figma:asset/a143ac96848e631d89d4ec1f407fc8eee3848191.png";
import imgImage7 from "figma:asset/9ffd843b057e30c947a1188efc722c7b47d174c1.png";
import imgImage8 from "figma:asset/307cb2e4cc7079193b0053d5d74ad30c57a93a7c.png";
import imgImage9 from "figma:asset/5a741fdb7123cad3b0a55a0f7d4dfc885524abe1.png";
import imgImage10 from "figma:asset/e662cc279b73e5cfacd0b278f8edd6ad90a67f86.png";
import imgImage11 from "figma:asset/d077edd0bc89890886996395bb6866bcb4c6573d.png";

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
        Gallery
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

function YearSelector() {
  return (
    <motion.div
      className="relative w-full pt-16 pb-4"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-[1920px] mx-auto px-[171px]">
        <div className="flex items-center justify-center gap-4">
          <motion.button
            className="content-stretch flex items-center px-[1.425px] py-[5.7px] relative rounded-[23.512px] shrink-0 size-[47.025px] border-[2.85px] border-[rgba(21,23,23,0.6)] border-solid bg-transparent cursor-pointer hover:bg-gray-100 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.1997 34.1997">
              <path d={svgPaths.p1a08500} stroke="#151717" strokeOpacity="0.6" strokeWidth="2.84998" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>

          <motion.div
            className="flex items-center gap-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.button
              className="relative rounded-[30px] shrink-0 px-[20px] py-[15px] border border-[#fabe06] border-solid bg-transparent cursor-pointer hover:bg-[#fabe06] transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] text-[#fabe06] text-[18px] tracking-[0.36px] whitespace-nowrap">2024</p>
            </motion.button>
            <motion.div
              className="flex items-center gap-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="size-[29.724px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.7239 29.7239">
                  <circle cx="14.862" cy="14.862" fill="#FABE06" r="14.862" />
                </svg>
              </div>
              <p className="font-['Poppins:SemiBold',sans-serif] leading-[normal] not-italic text-[#252525] text-[32px] tracking-[-0.96px] whitespace-nowrap">2025</p>
              <div className="size-[29.724px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.7239 29.7239">
                  <circle cx="14.862" cy="14.862" fill="#FABE06" r="14.862" />
                </svg>
              </div>
            </motion.div>
            <motion.button
              className="relative rounded-[30px] shrink-0 px-[20px] py-[15px] border border-[#fabe06] border-solid bg-transparent cursor-pointer hover:bg-[#fabe06] transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] text-[#fabe06] text-[18px] tracking-[0.36px] whitespace-nowrap">2026</p>
            </motion.button>
          </motion.div>

          <motion.button
            className="content-stretch flex items-center px-[4.275px] py-[5.7px] relative rounded-[22.087px] shrink-0 size-[44.175px] border-[#151717] border-[2.85px] border-solid bg-transparent cursor-pointer hover:bg-gray-100 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.1997 34.1997">
              <path d={svgPaths.p1271ad80} stroke="#151717" strokeWidth="2.84998" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>
        </div>

        <motion.div
          className="flex items-center justify-center mt-8"
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="h-0 w-[669.17px] border-t-[3.024px] border-[#FABE06]" />
        </motion.div>
      </div>
    </motion.div>
  );
}

function GalleryGrid() {
  const galleryImages = [
    imgImage, imgImage1, imgImage2, imgImage3,
    imgImage4, imgImage5, imgImage6, imgImage7,
    imgImage8, imgImage9, imgImage10, imgImage11,
  ];

  return (
    <motion.div
      className="relative w-full pt-4 pb-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-[1920px] mx-auto px-[171px]">
        {/* First Row */}
        <motion.div
          className="flex gap-6 mb-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          {galleryImages.slice(0, 4).map((img, index) => (
            <motion.div
              key={`row1-${index}`}
              className="h-[324.828px] relative rounded-[15.527px] overflow-hidden cursor-pointer flex-1"
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1] 
              }}
              whileHover={{ 
                scale: 1.05, 
                zIndex: 10,
                transition: { duration: 0.3 }
              }}
            >
              <img 
                alt="" 
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[15.527px] size-full" 
                src={img} 
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Second Row */}
        <motion.div
          className="flex gap-6 mb-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {galleryImages.slice(4, 8).map((img, index) => (
            <motion.div
              key={`row2-${index}`}
              className="h-[324.828px] relative rounded-[15.527px] overflow-hidden cursor-pointer flex-1"
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1] 
              }}
              whileHover={{ 
                scale: 1.05, 
                zIndex: 10,
                transition: { duration: 0.3 }
              }}
            >
              <img 
                alt="" 
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[15.527px] size-full" 
                src={img} 
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Third Row */}
        <motion.div
          className="flex gap-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {galleryImages.slice(8, 12).map((img, index) => (
            <motion.div
              key={`row3-${index}`}
              className="h-[324.828px] relative rounded-[15.527px] overflow-hidden cursor-pointer flex-1"
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1] 
              }}
              whileHover={{ 
                scale: 1.05, 
                zIndex: 10,
                transition: { duration: 0.3 }
              }}
            >
              <img 
                alt="" 
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[15.527px] size-full" 
                src={img} 
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

function ViewMoreButton() {
  return (
    <motion.div
      className="relative w-full py-12"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-[1920px] mx-auto px-[49px] flex justify-center">
        <motion.button
          className="bg-[#fabe06] content-stretch flex h-[54px] items-center justify-center px-[40px] py-[15px] relative rounded-[30px] cursor-pointer"
          whileHover={{ scale: 1.05, boxShadow: "0px 8px 20px rgba(250, 190, 6, 0.3)" }}
          whileTap={{ scale: 0.95 }}
        >
          <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-black text-[18px] tracking-[0.36px] whitespace-nowrap">View More</p>
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function GalleryPage() {
  return (
    <div className="bg-white w-full max-w-[1920px] mx-auto relative overflow-x-hidden" data-name="Gallery-Page">
      <Header />
      <HeroSection />
      <YearSelector />
      <GalleryGrid />
      <ViewMoreButton />
      <Footer />
    </div>
  );
}