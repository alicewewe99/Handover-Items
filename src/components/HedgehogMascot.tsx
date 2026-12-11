import React, { useState } from 'react';
import chalkIconImg from '../assets/images/hedgehog_chalk_icon_1796998635473.jpg';

interface HedgehogMascotProps {
  className?: string;
  size?: number | string;
  roundedClass?: string;
}

export const HedgehogMascot: React.FC<HedgehogMascotProps> = ({
  className = '',
  size = 64,
  roundedClass = 'rounded-2xl',
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`inline-flex items-center justify-center relative select-none shrink-0 overflow-hidden ${roundedClass} ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: '#f6efe2',
      }}
      aria-label="可愛卡通刺蝟拿著粉筆寫字"
      role="img"
    >
      {!imgError ? (
        <img
          src={chalkIconImg}
          alt="可愛卡通刺蝟拿著粉筆寫字"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
          loading="eager"
        />
      ) : (
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full"
          aria-hidden="true"
        >
          <rect width="120" height="120" rx="22" fill="#f6efe2" />
          <rect x="14" y="18" width="58" height="46" rx="6" fill="#273a2d" stroke="#8a5128" strokeWidth="4" />
          <path d="M24 38 Q36 30 48 40" stroke="#fbf7ed" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="76" cy="72" r="24" fill="#7c5035" />
          <circle cx="68" cy="76" r="18" fill="#f6dec3" />
          <circle cx="62" cy="72" r="2.5" fill="#2f2016" />
          <circle cx="72" cy="72" r="2.5" fill="#2f2016" />
          <circle cx="67" cy="77" r="2.5" fill="#3a2417" />
          <rect x="46" y="58" width="12" height="4" rx="2" transform="rotate(-35 46 58)" fill="#ffffff" />
        </svg>
      )}
    </div>
  );
};
