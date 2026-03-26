import clsx from "clsx";
import imgFrame4449167 from "figma:asset/50d4b9095d7c654d3a815ef6d01a45c04d8ca2da.png";
import imgFrame4449183 from "figma:asset/1140b71ca86cc2b817dd2dfbf0e1af361f5751f2.png";
import imgFrame4449184 from "figma:asset/1ccf83be7583924fae1f0e7efda755406df7f4f2.png";

function Wrapper1({ children }: React.PropsWithChildren<{}>) {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32.108px]">
      <div className="absolute bg-white inset-0 rounded-[32.108px]" />
      <div className="absolute inset-0 overflow-hidden rounded-[32.108px]">{children}</div>
    </div>
  );
}
type WrapperProps = {
  additionalClassNames?: string;
};

function Wrapper({ children, additionalClassNames = "" }: React.PropsWithChildren<WrapperProps>) {
  return (
    <div className={clsx("-translate-x-1/2 absolute h-[562px] rounded-[32.108px] shadow-[0px_3.444px_6.887px_0px_rgba(0,0,0,0.25)] top-[116px] w-[504px]", additionalClassNames)}>
      <Wrapper1>{children}</Wrapper1>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="relative size-full">
      <Wrapper additionalClassNames="left-[calc(50%-538px)]">
        <img alt="" className="absolute h-[134.45%] left-0 max-w-none top-[-0.07%] w-full" src={imgFrame4449167} />
      </Wrapper>
      <div className="-translate-x-1/2 absolute h-[562px] left-[calc(50%+2px)] rounded-[32.108px] shadow-[0px_3.444px_6.887px_0px_rgba(0,0,0,0.25)] top-[116px] w-[504px]">
        <Wrapper1>
          <img alt="" className="absolute h-[134.52%] left-[0.03%] max-w-none top-[-22.42%] w-full" src={imgFrame4449183} />
        </Wrapper1>
        <div className="absolute bg-[rgba(0,0,0,0.7)] h-[562px] left-0 rounded-[32.11px] top-0 w-[504px]" />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex h-[47.665px] items-center justify-end left-1/2 rounded-[5.296px] top-[calc(50%+213.64px)]">
          <div className="bg-[#fabe06] content-stretch flex h-[47.665px] items-center justify-center px-[28.837px] py-[13.457px] relative rounded-[26.48px] shrink-0 w-[158px]" data-name="Button">
            <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[15.752px] text-black tracking-[0.315px] whitespace-nowrap">Read More</p>
          </div>
        </div>
      </div>
      <Wrapper additionalClassNames="left-[calc(50%+542px)]">
        <img alt="" className="absolute h-[119.57%] left-[-0.06%] max-w-none top-[-5.2%] w-full" src={imgFrame4449184} />
      </Wrapper>
      <p className="-translate-x-1/2 absolute font-['Poppins:SemiBold',sans-serif] leading-[34px] left-[calc(50%+0.5px)] not-italic text-[26px] text-center text-white top-[488px] tracking-[-0.78px] w-[375px]">Most Ven. Professor Damminda Mahathero</p>
      <p className="-translate-x-1/2 absolute font-['Times_New_Roman:Bold',sans-serif] leading-[normal] left-[calc(50%+1.5px)] not-italic text-[#fabe06] text-[22px] text-center top-[416px] tracking-[-0.66px] w-[389px]">Chief Incumbent (Viharadhipati) of the historic Weediyagoda Raja Maha Viharaya</p>
    </div>
  );
}