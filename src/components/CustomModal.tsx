import React from 'react';
import { ModalState } from '../types';
import { playHapticEffect } from '../utils/date';
import { HedgehogMascot } from './HedgehogMascot';

interface CustomModalProps {
  modal: ModalState;
  onClose: () => void;
}

export const CustomModal: React.FC<CustomModalProps> = ({ modal, onClose }) => {
  if (!modal.isOpen) return null;

  const handleConfirm = () => {
    playHapticEffect();
    if (modal.onConfirm) {
      modal.onConfirm();
    }
    onClose();
  };

  const handleCancel = () => {
    playHapticEffect();
    onClose();
  };

  return (
    <div
      id="custom-modal"
      className="fixed inset-0 bg-[#1f291e]/55 backdrop-blur-xs z-50 flex items-center justify-center p-4 transition-all duration-200"
      onClick={modal.type === 'confirm' ? undefined : handleCancel}
    >
      <div
        id="modal-box"
        className="bg-[#faf5ea] border-2 border-[#8a5128]/45 p-6 rounded-3xl max-w-xs w-full text-center shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div id="modal-icon" className="flex justify-center items-center">
          {modal.icon === 'hedgehog' ? (
            <div className="border-2 border-[#8a5128]/30 rounded-2xl shadow-sm overflow-hidden">
              <HedgehogMascot size={68} roundedClass="rounded-xl" />
            </div>
          ) : (
            <div className="text-4xl">{modal.icon || '🍂'}</div>
          )}
        </div>
        <div
          id="modal-message"
          className="text-[#332419] text-base font-bold whitespace-pre-wrap leading-relaxed"
        >
          {modal.message}
        </div>

        {modal.type === 'confirm' ? (
          <div className="flex gap-2.5 pt-1">
            <button
              id="btn-modal-cancel"
              type="button"
              onClick={handleCancel}
              className="flex-1 min-h-[44px] py-2 rounded-xl text-sm font-bold bg-[#efe6d6] hover:bg-[#e5d9c3] text-[#4a3324] border border-[#8a5128]/25 transition-colors cursor-pointer"
            >
              取消
            </button>
            <button
              id="btn-modal-confirm"
              type="button"
              onClick={handleConfirm}
              className="flex-1 btn-rust min-h-[44px] py-2 text-sm font-bold cursor-pointer"
            >
              確定執行
            </button>
          </div>
        ) : (
          <button
            id="btn-modal-ok"
            type="button"
            onClick={handleCancel}
            className="w-full btn-moss min-h-[44px] py-2 text-sm font-bold cursor-pointer"
          >
            確定好囉！
          </button>
        )}
      </div>
    </div>
  );
};
