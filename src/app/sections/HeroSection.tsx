import { motion } from "motion/react";
import imgFrame44255 from "figma:asset/b5858aa14e17920964df25bd0c270bca3579dfe7.png";
import imgVector12 from "figma:asset/a4a88fce0438509dd3dc7ae7bbdf527bd0957449.png";
import svgPaths from "../../imports/svg-pzd2pgp4n7";
import { OutlineButton } from "../components/Button";

function HeroImageWithCircle() {
  return (
    <motion.div
      className="relative lg:absolute h-[300px] md:h-[400px] lg:h-[496px] w-full lg:w-[542px] lg:left-[862px] lg:top-[75px] mb-8 lg:mb-0"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      <div className="absolute h-full left-[4px] top-0 right-0 lg:right-auto lg:w-[538px]">
        <img alt="" className="absolute block w-full h-full object-contain lg:max-w-none lg:size-full" src={imgVector12} />
      </div>
      <div className="absolute left-2 lg:left-0 size-[80px] md:size-[90px] lg:size-[107px] bottom-0 lg:top-[389px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 134 134">
          <g filter="url(#filter0_n_1_360)" id="Ellipse 1">
            <circle cx="67" cy="67" fill="var(--fill-0, #F9F1D9)" r="67" />
            <circle cx="67" cy="67" r="66.5" stroke="var(--stroke-0, #FABE06)" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="134" id="filter0_n_1_360" width="134" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feTurbulence baseFrequency="2 2" numOctaves="3" result="noise" seed="345" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0" type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="shape" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(255, 192, 0, 0.1)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect1_noise_1_360">
                <feMergeNode in="shape" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </motion.div>
  );
}

export function HeroSection() {
  return (
    <div className="relative h-auto lg:h-[642px] lg:absolute left-0 overflow-clip top-0 lg:top-[107px] w-full max-w-[1536px] px-4 md:px-8 lg:px-0 py-12 lg:py-0 mt-0 lg:mt-0">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 1536 642\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(-107 -47.7 116.4 -288.1 1072 476.8)\\'><stop stop-color=\\'rgba(255,227,141,1)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(255,238,188,1)\\' offset=\\'0.5\\'/><stop stop-color=\\'rgba(255,250,234,1)\\' offset=\\'1\\'/></radialGradient></defs></svg>'), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} />
        <div className="absolute inset-0 opacity-10 overflow-hidden hidden lg:block">
          <img alt="" className="absolute h-[196.8%] left-[-16.8%] max-w-none top-[-33.39%] w-[124.23%]" src={imgFrame44255} />
        </div>
      </div>
      
      {/* Content Container */}
      <div className="relative z-10 flex flex-col lg:block">
        {/* Title and Description - Stack on mobile */}
        <div className="mb-8 lg:mb-0">
          <motion.div 
            className="capitalize font-['Cal_Sans:SemiBold',sans-serif] leading-tight lg:leading-[0] lg:absolute left-0 lg:left-[134px] not-italic text-[#2cc073] text-[32px] md:text-[48px] lg:text-[69px] lg:top-[114px] w-full lg:w-[590px] whitespace-pre-wrap mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-0">
              <span className="leading-[1.2] lg:leading-[65px] text-[#252525]">historical</span>
              <span className="leading-[1.2] lg:leading-[65px]">{` `}</span>
              <span className="leading-[1.2] lg:leading-[65px] text-[#fabe06]">{`weediyagoda `}</span>
            </p>
            <p className="leading-[1.2] lg:leading-[65px] text-[#252525]">maha viharaya</p>
          </motion.div>

          <motion.p 
            className="font-['Quicksand:Medium',sans-serif] font-medium leading-[1.6] lg:leading-[0] lg:absolute left-0 lg:left-[134px] text-[#353535] text-[14px] md:text-[15px] lg:text-[15.4px] lg:top-[314px] w-full lg:w-[566px] whitespace-pre-wrap mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="leading-[1.6] lg:leading-[25.3px]">Explore exclusive internship opportunities with</span>
            <span className="font-['Quicksand:Bold',sans-serif] font-bold leading-[1.6] lg:leading-[25.3px]">{` top local and multinational blue-chip companies and SMEs . `}</span>
            <span className="leading-[1.6] lg:leading-[25.3px]">{`Gain access to `}</span>
            <span className="font-['Quicksand:Bold',sans-serif] font-bold leading-[1.6] lg:leading-[25.3px]">{`one-on-one career guidance `}</span>
            <span className="leading-[1.6] lg:leading-[25.3px]">{`sessions designed to help you land your next internship with confidence. `}</span>
          </motion.p>

          {/* Button - Relative on mobile, absolute on desktop */}
          <div className="block lg:hidden mb-8">
            <div className="bg-[#f9f1d9] flex items-center justify-center px-[14px] py-[8px] rounded-[24px] w-full max-w-[377px] border border-[#252525]">
              <p className="font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] text-[#252525] text-[11.3px] text-center tracking-[0.226px]">
                This is Official Website for Weediyagoda Maha Viharaya
              </p>
            </div>
          </div>
          
          <div className="hidden lg:block">
            <OutlineButton>This is Official Website for Weediyagoda Maha Viharaya</OutlineButton>
          </div>
        </div>

        {/* Hero Image - Below content on mobile, positioned on desktop */}
        <div className="w-full lg:w-auto">
          <HeroImageWithCircle />
        </div>
      </div>
    </div>
  );
}