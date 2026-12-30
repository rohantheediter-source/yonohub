import React from 'react';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 'md' }) => {
  const containerSize =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';

  return (
    <div
      className={`${containerSize} relative rounded-full overflow-hidden flex-shrink-0 bg-white ring-1 ring-[#DCE4EE] shadow-sm`}
    >
      <img
        src="/yono-app-hub-logo.jpg"
        alt="Yono App Hub logo"
        className="w-full h-full object-cover"
      />
    </div>
  );
};
