import { motion } from "motion/react";
import imgIstockphoto1350701180612X612Enhanced3 from "figma:asset/da280159e2f821f208cb84115bd4396c9d44cea2.png";
import imgIstockphoto1350701180612X612Enhanced4 from "figma:asset/83a5369c2a63930588f1bd25d22f03f19e7c8d32.png";
import imgIstockphoto1350701180612X612Enhanced5 from "figma:asset/6030a32bfd5db10b761ad8a7d62bf819176b625a.png";
import imgIstockphoto1350701180612X612Enhanced6 from "figma:asset/39d4f1f9af128741ebe197747596b80cc6d449f4.png";

const galleryImages = [
  { src: imgIstockphoto1350701180612X612Enhanced3, objectFit: "object-contain" as const, name: "istockphoto-1350701180-612x612_enhanced 3" },
  { src: imgIstockphoto1350701180612X612Enhanced4, objectFit: "object-cover" as const, name: "istockphoto-1350701180-612x612_enhanced 4" },
  { src: imgIstockphoto1350701180612X612Enhanced5, objectFit: "special" as const, name: "istockphoto-1350701180-612x612_enhanced 5" },
  { src: imgIstockphoto1350701180612X612Enhanced6, objectFit: "object-contain" as const, name: "istockphoto-1350701180-612x612_enhanced 6" },
];

export function GallerySection() {
  // Calculate total width: 4 images * (377px + 9.6px margin) = 1546px
  const imageWidth = 377;
  const imageMargin = 9.6;
  const totalWidth = galleryImages.length * (imageWidth + imageMargin);
  
  return (
    <div className="absolute h-[565px] left-[149px] top-[758px] overflow-hidden" style={{ width: 'calc(100% - 149px)' }}>
      <motion.div 
        className="flex absolute left-0 top-0 h-full"
        animate={{
          x: [0, -totalWidth],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 20,
            ease: "linear",
          },
        }}
      >
        {/* First set of images */}
        {galleryImages.map((img, index) => (
          <motion.div 
            key={`set1-${index}`} 
            className="h-[565px] w-[377px] shrink-0 relative" 
            data-name={img.name} 
            style={{ marginRight: '9.6px' }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            <div className="absolute bg-[#d9d9d9] inset-0" />
            {img.objectFit === "special" ? (
              <div className="absolute inset-0 overflow-hidden">
                <img alt="" className="absolute h-[132.99%] left-[-102.91%] max-w-none top-[-20.32%] w-[304.55%]" src={img.src} />
              </div>
            ) : (
              <img alt="" className={`absolute max-w-none ${img.objectFit} size-full`} src={img.src} />
            )}
          </motion.div>
        ))}
        
        {/* Second set for seamless loop */}
        {galleryImages.map((img, index) => (
          <motion.div 
            key={`set2-${index}`} 
            className="h-[565px] w-[377px] shrink-0 relative" 
            data-name={img.name} 
            style={{ marginRight: '9.6px' }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            <div className="absolute bg-[#d9d9d9] inset-0" />
            {img.objectFit === "special" ? (
              <div className="absolute inset-0 overflow-hidden">
                <img alt="" className="absolute h-[132.99%] left-[-102.91%] max-w-none top-[-20.32%] w-[304.55%]" src={img.src} />
              </div>
            ) : (
              <img alt="" className={`absolute max-w-none ${img.objectFit} size-full`} src={img.src} />
            )}
          </motion.div>
        ))}

        {/* Third set for extra smooth infinite scroll */}
        {galleryImages.map((img, index) => (
          <motion.div 
            key={`set3-${index}`} 
            className="h-[565px] w-[377px] shrink-0 relative" 
            data-name={img.name} 
            style={{ marginRight: '9.6px' }}
          >
            <div className="absolute bg-[#d9d9d9] inset-0" />
            {img.objectFit === "special" ? (
              <div className="absolute inset-0 overflow-hidden">
                <img alt="" className="absolute h-[132.99%] left-[-102.91%] max-w-none top-[-20.32%] w-[304.55%]" src={img.src} />
              </div>
            ) : (
              <img alt="" className={`absolute max-w-none ${img.objectFit} size-full`} src={img.src} />
            )}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}