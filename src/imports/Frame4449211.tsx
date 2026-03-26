import clsx from "clsx";
import imgBehanceWeb3Mobile25 from "figma:asset/81636c09937e404acd0cf5a678940c8fac833e95.png";
import imgImage1 from "figma:asset/1eb620d77fdc799e8446e48584c2e64ccbee92cf.png";

function Wrapper({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-white h-[590.473px] relative rounded-[17.825px] shrink-0 w-[504.444px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">{children}</div>
      <div aria-hidden="true" className="absolute border-2 border-[#fabe06] border-solid inset-0 pointer-events-none rounded-[17.825px] shadow-[0px_3.565px_7.13px_0px_rgba(0,0,0,0.15)]" />
    </div>
  );
}
type BehanceWeb3MobileImageProps = {
  additionalClassNames?: string;
};

function BehanceWeb3MobileImage({ additionalClassNames = "" }: BehanceWeb3MobileImageProps) {
  return (
    <div className="absolute h-[252.281px] left-[20.85px] overflow-clip rounded-[8.941px] top-[18.25px] w-[462.733px]">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8.941px] size-full" src={imgBehanceWeb3Mobile25} />
      <ImageImage additionalClassNames="top-[-904.51px]" />
    </div>
  );
}
type ButtonText1Props = {
  text: string;
};

function ButtonText1({ text }: ButtonText1Props) {
  return (
    <div className="content-stretch flex h-[54px] items-center justify-center px-[32.67px] py-[15.246px] relative rounded-[30px] shrink-0 w-[179px]">
      <div aria-hidden="true" className="absolute border-2 border-[#fabe06] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[17.846px] text-black tracking-[0.3569px] whitespace-nowrap">{text}</p>
    </div>
  );
}
type ButtonTextProps = {
  text: string;
};

function ButtonText({ text }: ButtonTextProps) {
  return (
    <div className="bg-[#fabe06] content-stretch flex h-[54px] items-center justify-center px-[32.67px] py-[15.246px] relative rounded-[30px] shrink-0 w-[179px]">
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[17.846px] text-black tracking-[0.3569px] whitespace-nowrap">{text}</p>
    </div>
  );
}
type ImageImageProps = {
  additionalClassNames?: string;
};

function ImageImage({ additionalClassNames = "" }: ImageImageProps) {
  return (
    <div className={clsx("absolute h-[2048px] left-[-274.86px] w-[1366px]", additionalClassNames)}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-6.29%] max-w-none size-full top-[-2.55%]" src={imgImage1} />
      </div>
    </div>
  );
}
type TextProps = {
  text: string;
};

function Text({ text }: TextProps) {
  return (
    <div className="-translate-x-1/2 absolute h-[37.801px] left-[calc(50%-98.41px)] top-[310.23px] w-[265.908px]">
      <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[normal] left-0 not-italic text-[28px] text-black top-0 whitespace-nowrap">{text}</p>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="content-stretch flex gap-[30px] items-center relative size-full">
      <Wrapper>
        <Text text="Asala Perahara" />
        <p className="absolute font-['Quicksand:Medium',sans-serif] font-medium leading-[32px] left-[20.86px] text-[#252525] text-[20.856px] top-[359.85px] tracking-[-0.4171px] w-[462.733px]">Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.</p>
        <div className="absolute h-[252.281px] left-[20.85px] overflow-clip rounded-[8.941px] top-[18.25px] w-[462.733px]" data-name="Behance web 3 mobile 25">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8.941px] size-full" src={imgBehanceWeb3Mobile25} />
          <ImageImage additionalClassNames="top-[-898.25px]" />
        </div>
        <div className="-translate-y-1/2 absolute content-stretch flex h-[54px] items-center justify-end left-[21px] rounded-[6px] top-[calc(50%+220.5px)]">
          <ButtonText text="Read More" />
        </div>
        <div className="-translate-y-1/2 absolute content-stretch flex h-[54px] items-center justify-end left-[305px] rounded-[6px] top-[calc(50%+220.76px)]">
          <ButtonText1 text="2026.06.12" />
        </div>
      </Wrapper>
      <Wrapper>
        <Text text="Asala Perahara" />
        <p className="absolute font-['Quicksand:Medium',sans-serif] font-medium leading-[32px] left-[20.86px] text-[#252525] text-[20.856px] top-[359.85px] tracking-[-0.4171px] w-[462.733px]">Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.</p>
        <BehanceWeb3MobileImage />
        <div className="-translate-y-1/2 absolute content-stretch flex h-[54px] items-center justify-end left-[21px] rounded-[6px] top-[calc(50%+220.5px)]">
          <ButtonText text="Read More" />
        </div>
        <div className="-translate-y-1/2 absolute content-stretch flex h-[54px] items-center justify-end left-[305px] rounded-[6px] top-[calc(50%+220.76px)]">
          <ButtonText1 text="2026.06.12" />
        </div>
      </Wrapper>
      <Wrapper>
        <Text text="Asala Perahara" />
        <p className="absolute font-['Quicksand:Medium',sans-serif] font-medium leading-[32px] left-[20.86px] text-[#252525] text-[20.856px] top-[359.85px] tracking-[-0.4171px] w-[462.733px]">Qorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.</p>
        <BehanceWeb3MobileImage />
        <div className="-translate-y-1/2 absolute content-stretch flex h-[54px] items-center justify-end left-[21px] rounded-[6px] top-[calc(50%+220.5px)]">
          <ButtonText text="Read More" />
        </div>
        <div className="-translate-y-1/2 absolute content-stretch flex h-[54px] items-center justify-end left-[305px] rounded-[6px] top-[calc(50%+220.76px)]">
          <ButtonText1 text="2026.06.12" />
        </div>
      </Wrapper>
    </div>
  );
}