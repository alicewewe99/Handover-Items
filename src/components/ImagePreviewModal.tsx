import React from 'react';
import { Download, Copy, X } from 'lucide-react';
import { playHapticEffect } from '../utils/date';

interface ImagePreviewModalProps {
  imageSrc: string | null;
  onClose: () => void;
  onShowAlert: (msg: string, icon?: string) => void;
}

export const ImagePreviewModal: React.FC<ImagePreviewModalProps> = ({
  imageSrc,
  onClose,
  onShowAlert,
}) => {
  if (!imageSrc) return null;

  const handleDownload = () => {
    playHapticEffect();
    const link = document.createElement('a');
    const today = new Date().toISOString().slice(0, 10);
    link.download = `交班事項_${today}.png`;
    link.href = imageSrc;
    link.click();
    onShowAlert('📥 刺蝟老師已為您下載好黑板交班圖片！', 'hedgehog');
  };

  const handleCopyImage = async () => {
    playHapticEffect();
    try {
      if (navigator.clipboard && window.ClipboardItem) {
        const response = await fetch(imageSrc);
        const blob = await response.blob();
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob }),
        ]);
        onShowAlert('📋 黑板圖片已複製到剪貼簿！可直接貼上至 LINE 或通訊軟體', 'hedgehog');
      } else {
        handleDownload();
      }
    } catch {
      handleDownload();
    }
  };

  return (
    <div
      id="image-output-container"
      className="w-full mt-4 transition-all duration-200"
    >
      <div className="watercolour-card p-4 sm:p-5 text-center space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#8a5128]/15">
          <span className="text-[#4a3324] text-sm font-bold flex items-center gap-1.5">
            <span>🍂</span> 黑板成果圖片已生成
          </span>
          <button
            id="btn-close-image-top"
            type="button"
            onClick={() => {
              playHapticEffect();
              onClose();
            }}
            className="text-[#785c47] hover:text-[#b8502c] min-w-[40px] min-h-[40px] rounded-xl hover:bg-[#b8502c]/10 transition-colors flex items-center justify-center cursor-pointer"
            aria-label="關閉"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[#8f3b1e] text-xs font-medium">
          長按圖片（手機）或右鍵（電腦）即可快速分享或儲存圖片
        </p>

        <div className="relative overflow-hidden rounded-2xl border border-[#8a5128]/30 shadow-md bg-[#25382a]">
          <img
            id="final-display-img"
            src={imageSrc}
            alt="交班事項黑板圖片"
            className="w-full block select-all cursor-pointer"
          />
        </div>

        {/* Action Buttons for Image */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            id="btn-download-image"
            type="button"
            onClick={handleDownload}
            className="btn-rust min-h-[44px] px-3 py-2 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>直接下載圖片</span>
          </button>
          <button
            id="btn-copy-image"
            type="button"
            onClick={handleCopyImage}
            className="btn-moss min-h-[44px] px-3 py-2 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Copy className="w-4 h-4" />
            <span>複製圖片檔案</span>
          </button>
        </div>

        <button
          id="btn-close-image-bottom"
          type="button"
          onClick={() => {
            playHapticEffect();
            onClose();
          }}
          className="w-full min-h-[40px] text-xs text-[#4a3324] bg-[#f6efe2] hover:bg-[#e8dcc7] px-3 py-2 rounded-xl border border-[#8a5128]/20 transition-colors font-bold cursor-pointer"
        >
          關閉圖片預覽
        </button>
      </div>
    </div>
  );
};
