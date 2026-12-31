import React from 'react';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 'md' }) => {
  const containerSize =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';

  return (
    <div
      className={`${containerSize} relative rounded-full overflow-hidden flex-shrink-0 bg-white ring-2 ring-[#1FE04A]/70 shadow-[0_0_12px_rgba(31,224,74,0.35)]`}
    >
      <img
        src="/yono-app-hub-logo.jpg"
        alt="Yono App Hub logo"
        className="w-full h-full object-cover"
      />
    </div>
  );
};
