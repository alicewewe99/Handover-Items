import React from 'react';
import { HandoverDateItem } from '../types';
import { getTodayString, playHapticEffect } from '../utils/date';
import { Calendar, Plus, X } from 'lucide-react';

interface DateListProps {
  dates: HandoverDateItem[];
  onAddDate: (val?: string) => void;
  onRemoveDate: (id: string) => void;
  onUpdateDate: (id: string, val: string) => void;
  onClearDates: () => void;
  onShowAlert: (msg: string, icon?: string) => void;
}

export const DateList: React.FC<DateListProps> = ({
  dates,
  onAddDate,
  onRemoveDate,
  onUpdateDate,
  onClearDates,
  onShowAlert,
}) => {
  const handleRemove = (id: string) => {
    playHapticEffect();
    if (dates.length <= 1) {
      onShowAlert('至少需保留一個日期欄位唷！', '⚠️');
      return;
    }
    onRemoveDate(id);
  };

  const handleAddQuickDate = (daysAhead: number) => {
    playHapticEffect();
    const target = new Date();
    target.setDate(target.getDate() + daysAhead);
    const yyyy = target.getFullYear();
    const mm = String(target.getMonth() + 1).padStart(2, '0');
    const dd = String(target.getDate()).padStart(2, '0');
    const dateStr = `${yyyy}-${mm}-${dd}`;
    onAddDate(dateStr);
  };

  return (
    <div
      id="date-section-container"
      className="watercolour-card space-y-3.5 p-4 sm:p-5 backdrop-blur-xs transition-all"
    >
      <div className="flex justify-between items-center gap-2">
        <label
          htmlFor="primary-date-input"
          className="text-[#4a3324] text-sm font-bold flex items-center gap-2 cursor-default"
        >
          <Calendar className="w-4 h-4 text-[#b8502c]" />
          <span>選擇日期（可新增多個）</span>
        </label>
        <button
          id="btn-clear-dates"
          type="button"
          onClick={() => {
            playHapticEffect();
            onClearDates();
          }}
          className="text-xs text-[#6e5440] hover:text-[#b8502c] transition-colors font-bold px-2.5 min-h-[36px] rounded-lg hover:bg-[#b8502c]/10 whitespace-nowrap shrink-0 cursor-pointer"
        >
          重設為今日
        </button>
      </div>

      {/* Date input items */}
      <div id="date-list" className="space-y-2.5">
        {dates.map((item, index) => (
          <div key={item.id} className="flex gap-2 items-center">
            <input
              id={index === 0 ? 'primary-date-input' : `date-input-${item.id}`}
              type="date"
              value={item.date}
              onChange={(e) => onUpdateDate(item.id, e.target.value)}
              className="input-box px-3 min-h-[44px] text-[#332419] cursor-pointer tabular-nums"
            />
            <button
              id={`btn-remove-date-${item.id}`}
              type="button"
              onClick={() => handleRemove(item.id)}
              aria-label="刪除此日期"
              className="text-[#785c47] hover:text-[#b8502c] min-w-[44px] min-h-[44px] bg-[#fffdf8] rounded-xl border border-[#8a5128]/25 font-bold hover:bg-[#b8502c]/8 transition-colors shrink-0 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Quick selection buttons & Add button */}
      <div className="flex flex-wrap gap-2 pt-0.5">
        <button
          id="btn-quick-today"
          type="button"
          onClick={() => {
            if (dates.length > 0) {
              onUpdateDate(dates[0].id, getTodayString());
              playHapticEffect();
            }
          }}
          className="text-xs px-3 min-h-[40px] bg-[#b8502c]/10 hover:bg-[#b8502c]/18 text-[#8f3b1e] rounded-xl border border-[#b8502c]/25 font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          設首項為今天
        </button>
        <button
          id="btn-quick-tomorrow"
          type="button"
          onClick={() => handleAddQuickDate(1)}
          className="text-xs px-3 min-h-[40px] bg-[#466043]/10 hover:bg-[#466043]/18 text-[#364d34] rounded-xl border border-[#466043]/25 font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          + 新增明天
        </button>
      </div>

      <button
        id="btn-add-date"
        type="button"
        onClick={() => {
          playHapticEffect();
          onAddDate('');
        }}
        className="w-full btn-moss min-h-[44px] px-4 py-2 text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <Plus className="w-4 h-4 stroke-[2.5]" />
        <span>新增日期</span>
      </button>
    </div>
  );
};
