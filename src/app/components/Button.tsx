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
    <div className="absolute bg-[#f9f1d9] content-stretch flex h-[45px] items-center justify-center left-[133px] px-[14px] py-[8px] rounded-[24px] top-[450px] w-[377px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#252525] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <p className="font-['Quicksand:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#252525] text-[11.3px] text-center tracking-[0.226px]">
        {children}
      </p>
    </div>
  );
}