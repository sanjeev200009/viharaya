# Complete Code Reference

This document contains all the code for the Weediyagoda Maha Viharaya website. You can easily copy any section you need.

---

## 📄 Main App Component

### `/src/app/App.tsx`

```typescript
import { SocialIcons } from "./components/SocialIcons";
import { TopBar } from "./sections/TopBar";
import { NavigationBar } from "./sections/NavigationBar";
import { HeroSection } from "./sections/HeroSection";
import { AboutSection } from "./sections/AboutSection";
import { GallerySection } from "./sections/GallerySection";
import { ChiefIncumbentSection } from "./sections/ChiefIncumbentSection";
import { HistorySection } from "./sections/HistorySection";
import { DahamSchoolSection } from "./sections/DahamSchoolSection";
import { EventsSection } from "./sections/EventsSection";

export default function App() {
  return (
    <div className="bg-white relative size-full" data-name="Final">
      <TopBar />
      <NavigationBar />
      <SocialIcons />
      <HeroSection />
      <AboutSection />
      <GallerySection />
      <ChiefIncumbentSection />
      <HistorySection />
      <DahamSchoolSection />
      <EventsSection />
    </div>
  );
}
```

---

## 🎨 Components

### `/src/app/components/Button.tsx`

```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
  className?: string;
}

export function Button({ variant = 'primary', children, className = '' }: ButtonProps) {
  const variants = {
    primary: "bg-[#fabe06] text-black",
    secondary: "bg-black text-[#fabe06]",
    outline: "bg-[#f9f1d9] text-[#252525] border border-[#252525] border-solid"
  };

  return (
    <div 
      className={`content-stretch flex h-[54px] items-center justify-center px-[32.67px] py-[15.246px] rounded-[30px] w-[179px] ${variants[variant]} ${className}`}
      data-name="Button"
    >
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[17.846px] tracking-[0.3569px]">
        {children}
      </p>
    </div>
  );
}

export function HeroButton({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-black content-stretch flex h-[43px] items-center justify-center px-[29.29px] py-[13.669px] relative rounded-[30px] shrink-0 w-[145px]" data-name="Button">
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#fabe06] text-[16px] tracking-[0.32px]">
        {children}
      </p>
    </div>
  );
}

export function OutlineButton({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute bg-[#f9f1d9] content-stretch flex h-[56px] items-center justify-center left-[166px] px-[17.665px] py-[10px] rounded-[30px] top-[563px] w-[471px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#252525] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <p className="font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#252525] text-[14.132px] text-center tracking-[0.2826px]">
        {children}
      </p>
    </div>
  );
}
```

---

### `/src/app/components/NavigationArrows.tsx`

```typescript
import svgPaths from "../../imports/svg-pzd2pgp4n7";

function ChevronLeft() {
  return (
    <div className="relative shrink-0 size-[34.2px]" data-name="chevron-left">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.1997 34.1997">
        <g id="chevron-left">
          <path d={svgPaths.p1a08500} id="Icon" stroke="var(--stroke-0, #151717)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="2.84998" />
        </g>
      </svg>
    </div>
  );
}

function ChevronRight() {
  return (
    <div className="relative shrink-0 size-[34.2px]" data-name="chevron-right">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.1997 34.1997">
        <g id="chevron-right">
          <path d={svgPaths.p1271ad80} id="Icon" stroke="var(--stroke-0, #151717)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.84998" />
        </g>
      </svg>
    </div>
  );
}

interface NavigationArrowsProps {
  className?: string;
}

export function NavigationArrows({ className = '' }: NavigationArrowsProps) {
  return (
    <div className={`content-stretch flex gap-[18px] items-center ${className}`}>
      <div className="content-stretch flex items-center px-[1.425px] py-[5.7px] relative rounded-[23.512px] shrink-0 size-[47.025px]">
        <div aria-hidden="true" className="absolute border-[2.85px] border-[rgba(21,23,23,0.6)] border-solid inset-0 pointer-events-none rounded-[23.512px]" />
        <ChevronLeft />
      </div>
      <div className="content-stretch flex items-center px-[4.275px] py-[5.7px] relative rounded-[22.087px] shrink-0 size-[44.175px]">
        <div aria-hidden="true" className="absolute border-[#151717] border-[2.85px] border-solid inset-0 pointer-events-none rounded-[22.087px]" />
        <ChevronRight />
      </div>
    </div>
  );
}
```

---

### `/src/app/components/SocialIcons.tsx`

```typescript
import svgPaths from "../../imports/svg-pzd2pgp4n7";

function FacebookIcon() {
  return (
    <div className="relative shrink-0 size-[25px]">
      <div className="absolute left-0 size-[25px] top-0">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
          <circle cx="12.5" cy="12.5" fill="var(--fill-0, white)" id="Ellipse 1" r="12.5" />
        </svg>
      </div>
      <div className="absolute left-[7.33px] overflow-clip size-[10.667px] top-[7.33px]" data-name="Social Icons">
        <div className="absolute inset-[0_0_0.37%_0]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6669 10.6276">
            <path d={svgPaths.p2aa8c180} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function InstagramIcon() {
  return (
    <div className="relative shrink-0 size-[25px]">
      <div className="absolute left-0 size-[25px] top-0">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
          <circle cx="12.5" cy="12.5" fill="var(--fill-0, white)" id="Ellipse 1" r="12.5" />
        </svg>
      </div>
      <div className="absolute left-[7px] overflow-clip size-[10.667px] top-[7.33px]" data-name="Social Icons">
        <div className="absolute inset-[0_0.06%_0.02%_0]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6604 10.6646">
            <path d={svgPaths.p2c198300} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[24.32%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.47917 5.47917">
            <path d={svgPaths.p3ef5ef80} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[17.3%_17.3%_70.7%_70.7%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.27917 1.27917">
            <path d={svgPaths.p1d904200} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function TwitterIcon() {
  return (
    <div className="relative shrink-0 size-[25px]">
      <div className="absolute left-0 size-[25px] top-0">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
          <circle cx="12.5" cy="12.5" fill="var(--fill-0, white)" id="Ellipse 1" r="12.5" />
        </svg>
      </div>
      <div className="absolute left-[7.33px] size-[10.667px] top-[7.33px]" data-name="Social Icons">
        <div className="absolute inset-[0_0.48%_0_0]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.616 10.6666">
            <path d={svgPaths.p1dd1f400} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function LinkedInIcon() {
  return (
    <div className="relative shrink-0 size-[25px]">
      <div className="absolute left-0 size-[25px] top-0">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
          <circle cx="12.5" cy="12.5" fill="var(--fill-0, white)" id="Ellipse 1" r="12.5" />
        </svg>
      </div>
      <div className="absolute left-[7px] overflow-clip size-[10.667px] top-[7.33px]" data-name="Social Icons">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 10.6667">
          <path d={svgPaths.p374eeb00} fill="var(--fill-0, black)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

export function SocialIcons() {
  return (
    <div className="absolute content-stretch flex gap-[10.667px] items-center left-[1618px] top-[13px]">
      <FacebookIcon />
      <InstagramIcon />
      <TwitterIcon />
      <LinkedInIcon />
    </div>
  );
}
```

---

### `/src/app/components/Logo.tsx`

```typescript
import imgAdobeExpressFile52 from "figma:asset/1b8d9d0d2f2f2625d29cfa46427a35ebe03594b6.png";

export function Logo() {
  return (
    <div className="absolute h-[194px] left-[-396px] top-[-93px] w-[166px]">
      <div className="absolute bg-black h-[194px] left-0 rounded-[15px] top-0 w-[166px]" />
      <div className="-translate-y-1/2 absolute h-[142px] left-[11px] top-[calc(50%+9px)] w-[144px]" data-name="Adobe Express - file (5) 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAdobeExpressFile52} />
      </div>
    </div>
  );
}
```

---

## 📑 Sections

### `/src/app/sections/TopBar.tsx`

```typescript
import svgPaths from "../../imports/svg-pzd2pgp4n7";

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

export function TopBar() {
  return (
    <div className="absolute bg-black h-[50px] left-0 top-0 w-[1920px]">
      <div className="absolute content-stretch flex gap-[39px] items-center left-[358px] top-[10px]">
        <div className="h-[20px] relative shrink-0 w-[162px]">
          <div className="absolute h-[20px] left-0 top-0 w-[162px]">
            <p className="absolute font-['Jost:SemiBold',sans-serif] font-semibold leading-[normal] left-[30px] text-[14px] text-white top-0">Call: 04 226 24456</p>
            <PhoneIcon />
          </div>
        </div>
        <div className="flex h-[29.064px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "21.59375" } as React.CSSProperties}>
          <div className="flex-none rotate-90">
            <div className="h-0 relative w-[29.064px]">
              <div className="absolute inset-[-2px_0_0_0]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.0639 2">
                  <line id="Line 22" stroke="var(--stroke-0, #6C6C6C)" strokeDasharray="4 4" strokeWidth="2" x2="29.0639" y1="1" y2="1" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[20px] relative shrink-0 w-[198px]">
          <MailIcon />
          <p className="absolute font-['Jost:SemiBold',sans-serif] font-semibold leading-[normal] left-[30px] text-[14px] text-white top-0">Info@wisdomclean.com.au</p>
        </div>
      </div>
    </div>
  );
}
```

---

### `/src/app/sections/NavigationBar.tsx`

```typescript
import { HeroButton } from "../components/Button";
import { Logo } from "../components/Logo";

function NavigationMenu() {
  return (
    <div className="absolute content-stretch flex gap-[52px] items-center leading-[normal] left-[3px] not-italic text-[18px] text-black top-0">
      <p className="font-['Poppins:Bold',sans-serif] relative shrink-0">Home</p>
      <p className="font-['Poppins:Medium',sans-serif] relative shrink-0">About</p>
      <p className="font-['Poppins:Medium',sans-serif] relative shrink-0">History</p>
      <p className="font-['Poppins:Medium',sans-serif] relative shrink-0 w-[88px] whitespace-pre-wrap">Dhamma</p>
      <p className="font-['Poppins:Medium',sans-serif] relative shrink-0 w-[65px] whitespace-pre-wrap">Gallery</p>
      <p className="font-['Poppins:Medium',sans-serif] relative shrink-0 w-[65px] whitespace-pre-wrap">Events</p>
      <p className="font-['Poppins:Medium',sans-serif] relative shrink-0">Contacts</p>
    </div>
  );
}

export function NavigationBar() {
  return (
    <>
      <div className="absolute h-[84px] left-0 top-[50px] w-[1920px]">
        <div className="absolute bg-[#fabe06] h-[84px] left-0 top-0 w-[1920px]" />
        <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end left-[1607px] top-[calc(50%+0.5px)] w-[145px]">
          <HeroButton>Read More</HeroButton>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute h-[36px] left-1/2 top-[76px] w-[794px]">
        <Logo />
        <NavigationMenu />
        <div className="absolute h-0 left-0 top-[36px] w-[65px]">
          <div className="absolute inset-[-3px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 65 3">
              <line id="Line 21" stroke="var(--stroke-0, black)" strokeWidth="3" x2="65" y1="1.5" y2="1.5" />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
```

---

### `/src/app/sections/HeroSection.tsx`

Due to length, this section contains complex SVG filters and gradients. The full code is in the file `/src/app/sections/HeroSection.tsx`

Key features:
- Gradient background with radial gradient
- Large typography with multiple colors
- Featured image with decorative circles
- Description text with bold highlights
- CTA button

---

### `/src/app/sections/AboutSection.tsx`

```typescript
import { Button } from "../components/Button";
import { NavigationArrows } from "../components/NavigationArrows";
import imgRectangle23985 from "figma:asset/2150fc621082f4c5dd934465bd2007ca71abb6a6.png";
import imgRectangle23987 from "figma:asset/242351fb1508c31a2aaf253a83d9b8b34cbc78a7.png";

function ContentCard() {
  return (
    <div className="absolute h-[653px] left-[167px] top-[128px] w-[991px]">
      <div className="absolute border-3 border-[#fabe06] border-solid h-[653px] left-0 rounded-[40px] top-0 w-[991px]" />
      <div className="-translate-y-1/2 absolute content-stretch flex h-[54px] items-center justify-end left-[59px] rounded-[6px] top-[calc(50%+211.5px)]">
        <Button>Read More</Button>
      </div>
    </div>
  );
}

export function AboutSection() {
  return (
    <div className="absolute bg-white h-[1146px] left-0 overflow-clip top-[1758px] w-[1920px]">
      <ContentCard />
      <div className="absolute h-[623px] left-[854px] pointer-events-none rounded-[30px] top-[275px] w-[441px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[30px] size-full" src={imgRectangle23985} />
        <div aria-hidden="true" className="absolute border-b-[6.392px] border-l-[6.392px] border-solid border-t-[6.392px] border-white inset-0 rounded-[30px] shadow-[0px_6.392px_19.175px_0px_rgba(0,0,0,0.25)]" />
      </div>
      <div className="absolute h-[623px] left-[1308px] pointer-events-none rounded-[30px] top-[275px] w-[441px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[30px] size-full" src={imgRectangle23987} />
        <div aria-hidden="true" className="absolute border-b-[6.392px] border-solid border-t-[6.392px] border-white inset-0 rounded-[30px] shadow-[0px_6.392px_19.175px_0px_rgba(0,0,0,0.25)]" />
      </div>
      <NavigationArrows className="absolute left-[1638px] top-[183px]" />
      <div className="absolute bg-[#fabe06] h-[128px] left-0 top-[1018px] w-[1920px]" />
      <div className="absolute font-['Quicksand:SemiBold',sans-serif] font-semibold leading-[36px] left-[calc(50%-734px)] text-[#252525] text-[20px] text-justify top-[181px] w-[567px] whitespace-pre-wrap">
        <p className="mb-0">Norem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellus.</p>
        <p>&nbsp;</p>
      </div>
      <p className="-translate-x-1/2 absolute font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] left-1/2 text-[#252525] text-[26px] text-center top-[1073px] uppercase w-[1498px] whitespace-pre-wrap">{` The sin of a life time Are all rendered null Once Weediyagoda is worshiped, a single time. `}</p>
      <p className="-translate-x-1/2 absolute capitalize font-['Poppins:SemiBold',sans-serif] leading-[normal] left-1/2 not-italic text-[#252525] text-[54px] text-center top-[16px] tracking-[-1.62px] w-[1004px] whitespace-pre-wrap">Weediyagoda Sri Natha Dewalaya</p>
    </div>
  );
}
```

---

### Other Sections

The remaining sections follow similar patterns:

- **GallerySection.tsx** - Four-image grid layout
- **ChiefIncumbentSection.tsx** - Profile card with content box
- **HistorySection.tsx** - Background texture with content
- **DahamSchoolSection.tsx** - School information layout
- **EventsSection.tsx** - Events placeholder

All complete code is available in their respective files in `/src/app/sections/`

---

## 🎯 Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## 📦 File Sizes

- **Total Components**: 4 files
- **Total Sections**: 9 files
- **Main App**: 1 file
- **Total Lines**: ~1500+ lines of organized, maintainable code

---

## 🔗 Import Paths Quick Reference

```typescript
// Components
import { Button } from "./components/Button";
import { NavigationArrows } from "./components/NavigationArrows";
import { SocialIcons } from "./components/SocialIcons";
import { Logo } from "./components/Logo";

// Sections
import { TopBar } from "./sections/TopBar";
import { NavigationBar } from "./sections/NavigationBar";
import { HeroSection } from "./sections/HeroSection";
import { AboutSection } from "./sections/AboutSection";
import { GallerySection } from "./sections/GallerySection";
import { ChiefIncumbentSection } from "./sections/ChiefIncumbentSection";
import { HistorySection } from "./sections/HistorySection";
import { DahamSchoolSection } from "./sections/DahamSchoolSection";
import { EventsSection } from "./sections/EventsSection";

// Assets
import svgPaths from "../../imports/svg-pzd2pgp4n7";
import imgName from "figma:asset/[hash].png";
```

---

**This code reference provides easy access to all components and sections. Simply copy the code you need!**
