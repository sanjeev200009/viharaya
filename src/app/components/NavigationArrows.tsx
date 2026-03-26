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
