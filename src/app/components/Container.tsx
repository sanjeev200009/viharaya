interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`max-w-[1920px] mx-auto relative ${className}`}>
      {children}
    </div>
  );
}

export function PageContainer({ children, className = '' }: ContainerProps) {
  return (
    <div className={`w-full max-w-[1920px] mx-auto relative ${className}`}>
      {children}
    </div>
  );
}
