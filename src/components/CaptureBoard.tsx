import React, { forwardRef } from 'react';
import { HandoverDateItem, HandoverGroup } from '../types';
import { formatDate } from '../utils/date';
import { HedgehogMascot } from './HedgehogMascot';

interface CaptureBoardProps {
  dates: HandoverDateItem[];
  groups: HandoverGroup[];
}

export const CaptureBoard = forwardRef<HTMLDivElement, CaptureBoardProps>(
  ({ dates, groups }, ref) => {
    const validDates = dates.filter((d) => d.date.trim() !== '');
    const validGroups = groups.filter(
      (g) => g.name.trim() !== '' || g.task.trim() !== ''
    );

    return (
      <div
        id="capture-area"
        ref={ref}
        className="woodland-chalkboard w-full p-5 sm:p-6 relative select-none"
        style={{
          backgroundColor: '#25382a',
          borderColor: '#8a5128',
          boxSizing: 'border-box',
        }}
      >
        {/* Subtle scattered autumn leaf accents drawn in crisp SVG for html2canvas safety */}
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          className="pointer-events-none select-none"
          style={{ position: 'absolute', left: '12px', top: '10px', opacity: 0.55 }}
          aria-hidden="true"
        >
          <path
            d="M8 26 C10 17, 16 11, 26 8 C23 18, 17 24, 8 26 Z"
            fill="#d26d44"
          />
          <path
            d="M8 26 L21 13"
            stroke="#f3c677"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>

        {/* Hedgehog Teacher holding chalk badge */}
        <div
          className="pointer-events-none select-none"
          style={{
            position: 'absolute',
            right: '14px',
            top: '12px',
            borderRadius: '16px',
            border: '2px solid rgba(243, 198, 119, 0.55)',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
            overflow: 'hidden',
          }}
          aria-hidden="true"
        >
          <HedgehogMascot size={56} roundedClass="rounded-xl" />
        </div>

        {/* Chalkboard Title */}
        <div
          className="pr-16 pl-6 mb-4 pb-2.5 flex items-center gap-2"
          style={{
            borderBottom: '2px dashed rgba(243, 198, 119, 0.45)',
          }}
        >
          <h2
            className="font-bold tracking-wider text-xl sm:text-2xl"
            style={{ color: '#fbf7ed' }}
          >
            🍂 交班事項 🍁
          </h2>
        </div>

        {/* Dates Section */}
        <div
          className="text-sm sm:text-base mb-1.5 font-bold flex items-center gap-1.5"
          style={{ color: '#f3c677' }}
        >
          <span>📅</span>
          <span>日期：</span>
        </div>
        <div
          className="space-y-1 mb-4 pl-4 text-sm sm:text-base font-medium"
          style={{ color: '#f7f2e7' }}
        >
          {validDates.length > 0 ? (
            validDates.map((item) => (
              <div key={item.id} className="leading-relaxed flex items-center gap-1.5">
                <span>🗓️</span>
                <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {formatDate(item.date)}
                </span>
              </div>
            ))
          ) : (
            <div className="italic" style={{ color: 'rgba(247, 242, 231, 0.55)' }}>
              🗓️ 尚未選擇日期
            </div>
          )}
        </div>

        {/* Handover Groups Section */}
        <div
          className="text-sm sm:text-base pt-3 mb-2 font-bold flex items-center gap-1.5"
          style={{
            color: '#f3c677',
            borderTop: '1px dashed rgba(243, 198, 119, 0.32)',
          }}
        >
          <span>✏️</span>
          <span>黑板筆記交班內容：</span>
        </div>

        <div className="space-y-3 mt-1 min-h-[56px]">
          {validGroups.length > 0 ? (
            validGroups.map((group) => (
              <div
                key={group.id}
                className="p-3.5 rounded-xl transition-all"
                style={{
                  backgroundColor: 'rgba(255, 250, 238, 0.08)',
                  border: '1.5px dashed rgba(243, 198, 119, 0.38)',
                }}
              >
                <div
                  className="font-bold text-base flex items-center gap-1.5"
                  style={{ color: '#f6b190' }}
                >
                  <span>🦔</span>
                  <span>{group.name.trim() || '未填姓名'}</span>
                </div>
                <div
                  className="pl-6 mt-1.5 text-sm whitespace-pre-wrap leading-relaxed break-words"
                  style={{ color: '#fbf7ed' }}
                >
                  <span
                    className="font-semibold select-none mr-1"
                    style={{ color: '#f3c677' }}
                  >
                    📌
                  </span>
                  {group.task.trim() || '無事項'}
                </div>
              </div>
            ))
          ) : (
            <div
              className="text-center py-6 italic text-sm"
              style={{ color: 'rgba(251, 247, 237, 0.62)' }}
            >
              ✨ 刺蝟老師正在黑板旁等待寫下今天的筆記...
            </div>
          )}
        </div>

        {/* Chalkboard Footer & Chalk Tray Illustration */}
        <div
          className="mt-5 pt-3 flex items-center justify-between text-xs"
          style={{
            borderTop: '1px dashed rgba(243, 198, 119, 0.28)',
            color: 'rgba(247, 242, 231, 0.78)',
          }}
        >
          <span>🍂 秋色森林 · 刺蝟老師交班黑板</span>

          {/* Little Chalk Sticks & Duster on Ledge */}
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span
              style={{
                display: 'inline-block',
                width: '18px',
                height: '5px',
                borderRadius: '2px',
                backgroundColor: '#fbf7ed',
              }}
            />
            <span
              style={{
                display: 'inline-block',
                width: '14px',
                height: '5px',
                borderRadius: '2px',
                backgroundColor: '#f3c677',
              }}
            />
            <span
              style={{
                display: 'inline-block',
                width: '24px',
                height: '8px',
                borderRadius: '3px',
                backgroundColor: '#a46434',
                borderBottom: '3px solid #2b241d',
              }}
            />
          </div>
        </div>
      </div>
    );
  }
);

CaptureBoard.displayName = 'CaptureBoard';
