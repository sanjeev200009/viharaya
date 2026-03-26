import { ResponsiveHeader } from "./components/ResponsiveHeader";
import { ResponsiveFooter } from "./components/ResponsiveFooter";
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
import { FooterSection } from "./sections/FooterSection";
import { ResponsiveAboutSection, ResponsiveChiefIncumbentSection, ResponsiveEventsSection } from "./sections/ResponsiveSections";

export default function HomePage() {
  return (
    <div className="bg-white relative w-full min-h-screen overflow-x-hidden" data-name="Final">
      {/* Responsive header for mobile/tablet */}
      <div className="lg:hidden">
        <ResponsiveHeader />
      </div>
      
      {/* Desktop header */}
      <div className="hidden lg:block max-w-[1536px] mx-auto relative">
        <TopBar />
        <NavigationBar />
        <SocialIcons />
      </div>
      
      {/* Main content */}
      <div className="w-full">
        <HeroSection />
        
        {/* Use responsive sections for mobile/tablet, original for desktop */}
        <div className="lg:hidden">
          <ResponsiveAboutSection />
          <ResponsiveChiefIncumbentSection />
          <ResponsiveEventsSection />
        </div>
        
        <div className="hidden lg:block max-w-[1536px] mx-auto relative">
          <AboutSection />
          <GallerySection />
          <ChiefIncumbentSection />
          <HistorySection />
          <DahamSchoolSection />
          <EventsSection />
        </div>
        
        {/* Footer - Responsive for mobile, original for desktop */}
        <div className="lg:hidden">
          <ResponsiveFooter />
        </div>
        <div className="hidden lg:block">
          <FooterSection />
        </div>
      </div>
    </div>
  );
}