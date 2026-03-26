import { motion, AnimatePresence } from "motion/react";
import { Link, useLocation } from "react-router";
import { X, Menu } from "lucide-react";
import { useState } from "react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const location = useLocation();

  const menuItems = [
    { text: "Home", link: "/" },
    { text: "About", link: "/about" },
    { text: "History", link: "/" },
    { text: "Dhamma", link: "/" },
    { text: "Gallery", link: "/gallery" },
    { text: "Events", link: "/" },
    { text: "Contacts", link: "/" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Menu Panel */}
          <motion.div
            className="fixed top-0 right-0 bottom-0 w-[280px] bg-[#fabe06] z-50 shadow-2xl lg:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/10 transition-colors"
              aria-label="Close menu"
            >
              <X size={24} className="text-black" />
            </button>

            {/* Menu Items */}
            <nav className="flex flex-col gap-2 mt-20 px-6">
              {menuItems.map((item, index) => {
                const isActive = item.link === location.pathname;
                return (
                  <Link
                    key={item.text}
                    to={item.link}
                    onClick={onClose}
                    className="no-underline"
                  >
                    <motion.div
                      className={`px-4 py-3 rounded-lg transition-colors ${
                        isActive
                          ? "bg-black text-[#fabe06] font-bold"
                          : "text-black hover:bg-black/10"
                      }`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <p className="font-['Poppins:Medium',sans-serif] text-[18px] m-0">
                        {item.text}
                      </p>
                    </motion.div>
                  </Link>
                );
              })}
            </nav>

            {/* Contact Info */}
            <div className="absolute bottom-8 left-6 right-6">
              <div className="bg-black/10 rounded-lg p-4">
                <p className="font-['Poppins:SemiBold',sans-serif] text-[14px] text-black mb-2">
                  Contact Us
                </p>
                <p className="font-['Quicksand:Medium',sans-serif] text-[12px] text-black/80 mb-1">
                  Call: 04 226 24456
                </p>
                <p className="font-['Quicksand:Medium',sans-serif] text-[12px] text-black/80">
                  Info@wisdomclean.com.au
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="lg:hidden p-2 rounded-lg hover:bg-black/10 transition-colors"
      aria-label="Open menu"
    >
      <Menu size={28} className="text-black" />
    </button>
  );
}
