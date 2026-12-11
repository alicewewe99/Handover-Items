import React, { useState } from 'react';
import { usePWAInstall } from '../utils/usePWAInstall';
import { playHapticEffect } from '../utils/date';
import { Download, Smartphone, CheckCircle2 } from 'lucide-react';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#395036]">
        <CheckCircle2 className="w-4 h-4 text-[#466043]" />
        <span>已安裝為桌面應用程式</span>
      </span>
    );
  }

  // Chromium / Android / Desktop PWA installation flow
  if (isInstallable) {
    return (
      <button
        id="btn-pwa-install"
        type="button"
        onClick={() => {
          playHapticEffect();
          install();
        }}
        className="btn-moss inline-flex items-center gap-2 px-4 min-h-[42px] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
      >
        <img
          src="/pwa-192x192.png"
          alt="刺蝟拿粉筆圖示"
          className="w-5 h-5 rounded-md object-cover border border-[#fbf7ed]/40"
        />
        <span>安裝到桌面</span>
        <Download className="w-3.5 h-3.5" />
      </button>
    );
  }

  // iOS Safari flow (guided manual add to home screen)
  if (isIOS) {
    return (
      <>
        <button
          id="btn-pwa-ios-guide"
          type="button"
          onClick={() => {
            playHapticEffect();
            setShowIOSGuide(true);
          }}
          className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded-xl text-xs font-bold text-[#332419] bg-[#f6efe2] hover:bg-[#e8dcc7] border border-[#8a5128]/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <img
            src="/pwa-192x192.png"
            alt="刺蝟拿粉筆圖示"
            className="w-5 h-5 rounded-md object-cover"
          />
          <span>加到 iPhone 桌面</span>
          <Smartphone className="w-3.5 h-3.5 text-[#b8502c]" />
        </button>

        {showIOSGuide && (
          <IOSInstallGuideModal onClose={() => setShowIOSGuide(false)} />
        )}
      </>
    );
  }

  // Generic desktop / browser fallback button to show icon & installation instructions
  return (
    <>
      <button
        id="btn-pwa-preview-icon"
        type="button"
        onClick={() => {
          playHapticEffect();
          setShowIOSGuide(true);
        }}
        className="inline-flex items-center gap-2 px-3.5 min-h-[42px] rounded-xl text-xs font-bold text-[#332419] bg-[#f6efe2] hover:bg-[#e8dcc7] border border-[#8a5128]/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <img
          src="/pwa-192x192.png"
          alt="刺蝟拿粉筆圖示"
          className="w-5 h-5 rounded-md object-cover"
        />
        <span>桌面圖示預覽</span>
      </button>

      {showIOSGuide && (
        <IOSInstallGuideModal onClose={() => setShowIOSGuide(false)} />
      )}
    </>
  );
};

const IOSInstallGuideModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div
    id="ios-pwa-modal"
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f291e]/55 backdrop-blur-xs p-4"
    onClick={onClose}
  >
    <div
      className="w-full max-w-xs rounded-3xl bg-[#faf5ea] p-6 shadow-2xl border-2 border-[#8a5128]/45 text-center space-y-4"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-center">
        <img
          src="/pwa-192x192.png"
          alt="可愛卡通刺蝟拿著粉筆寫字桌面圖示"
          className="w-20 h-20 rounded-2xl shadow-md border-2 border-[#8a5128]/35 object-cover"
        />
      </div>

      <h3 className="text-base font-bold text-[#4a3324]">
        將刺蝟交班黑板加到桌面
      </h3>

      <div className="bg-[#fffdf8] p-3.5 rounded-2xl border border-[#8a5128]/20 text-xs text-[#4a3324] text-left space-y-2 leading-relaxed font-medium">
        <p className="flex items-start gap-1.5">
          <span className="font-bold text-[#b8502c]">1.</span>
          <span>
            手機 Safari 請點底部<strong>「分享」按鈕</strong>，或電腦 Chrome / Edge 點網址列右側<strong>「安裝」圖示</strong>。
          </span>
        </p>
        <p className="flex items-start gap-1.5">
          <span className="font-bold text-[#b8502c]">2.</span>
          <span>
            選擇<strong>「加入主畫面」</strong>或<strong>「安裝應用程式」</strong>。
          </span>
        </p>
        <p className="flex items-start gap-1.5">
          <span className="font-bold text-[#b8502c]">3.</span>
          <span>
            完成後即可在桌面看到可愛刺蝟拿粉筆寫字的專屬圖示囉！
          </span>
        </p>
      </div>

      <button
        type="button"
        onClick={() => {
          playHapticEffect();
          onClose();
        }}
        className="w-full btn-moss min-h-[44px] py-2 text-xs font-bold cursor-pointer"
      >
        我知道了！
      </button>
    </div>
  </div>
);
