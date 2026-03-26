import { motion } from "motion/react";
import imgAdobeExpressFile53 from "figma:asset/1b8d9d0d2f2f2625d29cfa46427a35ebe03594b6.png";
import { Facebook, Instagram, Linkedin, Youtube, Phone, Mail } from "lucide-react";

export function ResponsiveFooter() {
  return (
    <motion.div 
      className="w-full bg-[#fabe06] py-12 md:py-16 px-4 md:px-8"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Logo and Title */}
        <div className="flex items-center gap-4 mb-8 md:mb-12">
          <img 
            src={imgAdobeExpressFile53} 
            alt="Temple Logo" 
            className="w-[70px] h-[70px] md:w-[88px] md:h-[88px] object-contain"
          />
          <div>
            <p className="font-['Poppins:SemiBold',sans-serif] text-[#252525] text-[16px] md:text-[18.9px] leading-tight capitalize">
              historical weediyagoda<br />maha viharaya
            </p>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Contact Info */}
          <div>
            <h3 className="font-['Poppins:SemiBold',sans-serif] text-[#252525] text-[18px] md:text-[21.3px] mb-4">
              Contact Us
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone size={18} className="text-[#252525]" />
                <p className="font-['Poppins:SemiBold',sans-serif] text-[#252525] text-[14px] md:text-[16.5px]">
                  04 226 24456
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={18} className="text-[#252525]" />
                <p className="font-['Poppins:SemiBold',sans-serif] text-[#252525] text-[14px] md:text-[16.5px]">
                  Info@wisdomclean.com.au
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links 1 */}
          <div>
            <h3 className="font-['Poppins:SemiBold',sans-serif] text-[#252525] text-[18px] md:text-[21.3px] mb-4">
              Quick Links
            </h3>
            <div className="space-y-3 font-['Quicksand:SemiBold',sans-serif] font-semibold text-[#252525] text-[14px] md:text-[16.4px]">
              <p className="cursor-pointer hover:underline">Home</p>
              <p className="cursor-pointer hover:underline">About</p>
              <p className="cursor-pointer hover:underline">History</p>
              <p className="cursor-pointer hover:underline">Dhamma</p>
            </div>
          </div>

          {/* Quick Links 2 */}
          <div>
            <h3 className="font-['Poppins:SemiBold',sans-serif] text-[#252525] text-[18px] md:text-[21.3px] mb-4 opacity-0 md:opacity-100">
              &nbsp;
            </h3>
            <div className="space-y-3 font-['Quicksand:Medium',sans-serif] font-medium text-[#252525] text-[14px] md:text-[16.4px]">
              <p className="cursor-pointer hover:underline">Gallery</p>
              <p className="cursor-pointer hover:underline">Events</p>
              <p className="cursor-pointer hover:underline">Contact Us</p>
            </div>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="font-['Poppins:SemiBold',sans-serif] text-[#252525] text-[18px] md:text-[21.3px] mb-4">
              Follow Us
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 cursor-pointer hover:opacity-80">
                <Facebook size={20} className="text-[#252525]" />
                <p className="font-['Quicksand:Medium',sans-serif] font-medium text-[#252525] text-[14px] md:text-[16.4px]">
                  Facebook
                </p>
              </div>
              <div className="flex items-center gap-2 cursor-pointer hover:opacity-80">
                <Instagram size={20} className="text-[#252525]" />
                <p className="font-['Quicksand:Medium',sans-serif] font-medium text-[#252525] text-[14px] md:text-[16.4px]">
                  Instagram
                </p>
              </div>
              <div className="flex items-center gap-2 cursor-pointer hover:opacity-80">
                <Linkedin size={20} className="text-[#252525]" />
                <p className="font-['Quicksand:Medium',sans-serif] font-medium text-[#252525] text-[14px] md:text-[16.4px]">
                  LinkedIn
                </p>
              </div>
              <div className="flex items-center gap-2 cursor-pointer hover:opacity-80">
                <Youtube size={20} className="text-[#252525]" />
                <p className="font-['Quicksand:Medium',sans-serif] font-medium text-[#252525] text-[14px] md:text-[16.4px]">
                  Youtube
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mb-8">
          <p className="font-['Quicksand:Medium',sans-serif] font-medium text-[#252525] text-[15px] md:text-[17.7px] leading-[1.5]">
            Join our newsletter to stay up to date on features and releases.
          </p>
        </div>
      </div>

      {/* Bottom Black Bar */}
      <div className="bg-black py-6 md:py-8 -mx-4 md:-mx-8 px-4 md:px-8 mt-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-['Poppins:Medium',sans-serif] text-white text-[14px] md:text-[16px]">
            © 2026 Weediyagoda Maha Viharaya.
          </p>
          <div className="flex gap-4 md:gap-6 text-white text-[14px] md:text-[16px] underline">
            <p className="cursor-pointer hover:opacity-80">Privacy Policy</p>
            <p className="cursor-pointer hover:opacity-80">Terms of Service</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
