import React, { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';
import { HandoverDateItem, HandoverGroup, ModalState } from './types';
import { getTodayString, formatDate, playHapticEffect } from './utils/date';
import { CaptureBoard } from './components/CaptureBoard';
import { DateList } from './components/DateList';
import { GroupList } from './components/GroupList';
import { CustomModal } from './components/CustomModal';
import { ImagePreviewModal } from './components/ImagePreviewModal';
import { HedgehogMascot } from './components/HedgehogMascot';
import { PWAInstallButton } from './components/PWAInstallButton';
import { ClipboardCopy, Camera, Trash2 } from 'lucide-react';
import woodlandBgImg from './assets/images/autumn_woodland_bg_1796998636300.jpg';
import hedgehogTeacherImg from './assets/images/hedgehog_teacher_chalkboard_1796998636558.jpg';

const STORAGE_KEY_DATES = 'store_shift_dates';
const STORAGE_KEY_GROUPS = 'store_shift_groups';

function createFreshDates(): HandoverDateItem[] {
  return [{ id: `date-${Date.now()}`, date: getTodayString() }];
}

function createFreshGroups(): HandoverGroup[] {
  return [{ id: `group-${Date.now()}`, name: '', task: '' }];
}

export default function App() {
  const [dates, setDates] = useState<HandoverDateItem[]>(() => createFreshDates());
  const [groups, setGroups] = useState<HandoverGroup[]>(() => createFreshGroups());
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState<boolean>(false);
  const [teacherImgError, setTeacherImgError] = useState<boolean>(false);
  const [bgImgError, setBgImgError] = useState<boolean>(false);
  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    message: '',
    icon: 'hedgehog',
    type: 'alert',
  });

  const captureRef = useRef<HTMLDivElement>(null);
  const imageOutputRef = useRef<HTMLDivElement>(null);

  // 每次開啟自動清除舊資料 (Automatically clear old stored data on every launch)
  useEffect(() => {
    try {
      localStorage.removeItem(STORAGE_KEY_DATES);
      localStorage.removeItem(STORAGE_KEY_GROUPS);
    } catch {
      // Ignore storage restrictions
    }
    setDates(createFreshDates());
    setGroups(createFreshGroups());
    setGeneratedImage(null);
  }, []);

  // Modal helpers
  const showAlert = (message: string, icon = 'hedgehog') => {
    playHapticEffect();
    setModal({
      isOpen: true,
      message,
      icon,
      type: 'alert',
    });
  };

  const showConfirm = (message: string, onConfirm: () => void, icon = '⚠️') => {
    playHapticEffect();
    setModal({
      isOpen: true,
      message,
      icon,
      type: 'confirm',
      onConfirm,
    });
  };

  const closeModal = () => {
    playHapticEffect();
    setModal((prev) => ({ ...prev, isOpen: false }));
  };

  // Date handlers
  const handleAddDate = (val = '') => {
    playHapticEffect();
    setDates((prev) => [...prev, { id: `date-${Date.now()}`, date: val }]);
  };

  const handleRemoveDate = (id: string) => {
    playHapticEffect();
    setDates((prev) => prev.filter((d) => d.id !== id));
  };

  const handleUpdateDate = (id: string, val: string) => {
    setDates((prev) =>
      prev.map((d) => (d.id === id ? { ...d, date: val } : d))
    );
  };

  const handleClearDates = () => {
    playHapticEffect();
    setDates(createFreshDates());
  };

  // Group handlers
  const handleAddGroup = (name = '', task = '') => {
    playHapticEffect();
    setGroups((prev) => [
      ...prev,
      { id: `group-${Date.now()}`, name, task },
    ]);
  };

  const handleRemoveGroup = (id: string) => {
    playHapticEffect();
    setGroups((prev) => prev.filter((g) => g.id !== id));
  };

  const handleUpdateGroup = (
    id: string,
    field: 'name' | 'task',
    value: string
  ) => {
    setGroups((prev) =>
      prev.map((g) => (g.id === id ? { ...g, [field]: value } : g))
    );
  };

  // Copy all content
  const copyAll = async () => {
    playHapticEffect();
    let datesText = '';
    dates.forEach((d) => {
      if (d.date.trim()) {
        datesText += `🗓️ ${formatDate(d.date)}\n`;
      }
    });

    let groupText = '';
    groups.forEach((g) => {
      const nameVal = g.name.trim();
      const taskVal = g.task.trim();
      if (nameVal || taskVal) {
        groupText += `🦔 姓名：${nameVal || '未填'}\n📌 事項：\n${taskVal || '無'}\n\n`;
      }
    });

    const final = `🍂 交班事項 🍂\n日期：\n${datesText || '未填日期\n'}\n${groupText || '尚無交班事項'}`.trim();

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(final);
        showAlert('📋 交班內容與秋日筆記已成功複製到剪貼簿！', '🎉');
        return;
      }
    } catch {
      // Fallback
    }

    const ta = document.createElement('textarea');
    ta.value = final;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showAlert('📋 交班內容與秋日筆記已成功複製到剪貼簿！', '🎉');
    } catch {
      showAlert('複製失敗，請手動選取文字複製。', '❌');
    }
    document.body.removeChild(ta);
  };

  // Generate Image via html2canvas
  const generateFinalImage = async () => {
    if (!captureRef.current) return;
    playHapticEffect();
    setIsCapturing(true);

    try {
      const canvas = await html2canvas(captureRef.current, {
        scale: 3,
        backgroundColor: '#f7f1e3',
        useCORS: true,
        logging: false,
      });

      const dataUrl = canvas.toDataURL('image/png');
      setGeneratedImage(dataUrl);

      setTimeout(() => {
        imageOutputRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);

      showAlert('🍂 刺蝟老師的黑板交班圖片已順利生成！', 'hedgehog');
    } catch {
      showAlert('產生成品圖片失敗，請稍後再試。', '❌');
    } finally {
      setIsCapturing(false);
    }
  };

  // Reset all
  const resetAllData = () => {
    playHapticEffect();
    showConfirm(
      '確定要清空所有填寫內容嗎？此動作將還原為今日空白交班黑板。',
      () => {
        try {
          localStorage.removeItem(STORAGE_KEY_DATES);
          localStorage.removeItem(STORAGE_KEY_GROUPS);
        } catch {
          // Ignore
        }
        setDates(createFreshDates());
        setGroups(createFreshGroups());
        setGeneratedImage(null);
        showAlert('🧹 已清空所有內容，重設為今日空白交班黑板。', '🍂');
      },
      '🧹'
    );
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden pb-16">
      {/* Autumn Woodland Watercolour Backdrop with Gentle Sunlight */}
      <div
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        {!bgImgError && (
          <img
            src={woodlandBgImg}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBgImgError(true)}
            className="w-full h-full object-cover opacity-35"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(250,246,236,0.72) 0%, rgba(246,238,220,0.82) 50%, rgba(239,227,205,0.88) 100%)',
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7">
        {/* Top Bar Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#8a5128]/15">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="border-2 border-[#8a5128]/30 rounded-2xl shadow-sm overflow-hidden shrink-0">
              <HedgehogMascot size={54} roundedClass="rounded-xl" />
            </div>
            <div className="min-w-0">
              <h1
                id="app-title"
                className="text-2xl sm:text-3xl font-extrabold tracking-wide text-[#4a3324] truncate"
              >
                交班事項
              </h1>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm text-[#6e5440] font-medium mt-0.5">
                <span>秋色水彩森林</span>
                <span aria-hidden="true">·</span>
                <span>刺蝟老師黑板筆記</span>
                <span aria-hidden="true">·</span>
                <span>每次開啟自動清除舊資料</span>
              </div>
            </div>
          </div>

          <div className="shrink-0">
            <PWAInstallButton />
          </div>
        </header>

        {/* Responsive 2-Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Column: Hedgehog Teacher Scene + Live Big Chalkboard Preview */}
          <section
            id="preview-section"
            className="lg:col-span-6 lg:sticky lg:top-6 space-y-4"
          >
            {/* Cute Cartoon Big Chalkboard Hedgehog Teacher Writing Notes Illustration */}
            <div className="watercolour-card overflow-hidden">
              <div className="relative aspect-[16/9] sm:aspect-[16/10] w-full overflow-hidden bg-[#f2e8d4]">
                {!teacherImgError ? (
                  <img
                    src={hedgehogTeacherImg}
                    alt="可愛卡通刺蝟老師站在大黑板前拿著粉筆寫筆記"
                    referrerPolicy="no-referrer"
                    onError={() => setTeacherImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#2b4131] via-[#354f3a] to-[#8a5128] text-[#fbf7ed] p-6 text-center">
                    <HedgehogMascot size={72} />
                    <p className="mt-2 text-sm font-bold">
                      刺蝟老師正在黑板前寫筆記
                    </p>
                  </div>
                )}
                <div
                  className="absolute inset-x-0 bottom-0 px-4 py-2.5 flex items-center justify-between text-xs font-bold text-[#fbf7ed]"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(31, 44, 33, 0.85) 0%, rgba(31, 44, 33, 0.35) 65%, transparent 100%)',
                  }}
                >
                  <span>🍂 秋色森林教室 · 刺蝟老師寫筆記</span>
                  <span>{isCapturing ? '圖片生成中...' : '即時同步黑板'}</span>
                </div>
              </div>
            </div>

            {/* Real-time Big Chalkboard Bulletin Preview */}
            <CaptureBoard ref={captureRef} dates={dates} groups={groups} />

            {/* Generated Image Preview Area */}
            <div ref={imageOutputRef}>
              <ImagePreviewModal
                imageSrc={generatedImage}
                onClose={() => setGeneratedImage(null)}
                onShowAlert={showAlert}
              />
            </div>
          </section>

          {/* Right Column: Editing Form Controls & Primary Actions */}
          <main className="lg:col-span-6 space-y-4">
            {/* Date Picker Section */}
            <DateList
              dates={dates}
              onAddDate={handleAddDate}
              onRemoveDate={handleRemoveDate}
              onUpdateDate={handleUpdateDate}
              onClearDates={handleClearDates}
              onShowAlert={showAlert}
            />

            {/* Handover Groups Section */}
            <GroupList
              groups={groups}
              onAddGroup={handleAddGroup}
              onRemoveGroup={handleRemoveGroup}
              onUpdateGroup={handleUpdateGroup}
              onShowAlert={showAlert}
            />

            {/* Primary Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                id="btn-copy-all"
                type="button"
                onClick={copyAll}
                className="btn-rust min-h-[48px] py-3 px-4 font-bold flex items-center justify-center gap-2 text-sm cursor-pointer whitespace-nowrap"
              >
                <ClipboardCopy className="w-4 h-4 shrink-0" />
                <span>複製全部內容</span>
              </button>

              <button
                id="btn-generate-image"
                type="button"
                onClick={generateFinalImage}
                disabled={isCapturing}
                className="btn-moss min-h-[48px] py-3 px-4 font-bold flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-75 whitespace-nowrap"
              >
                <Camera className="w-4 h-4 shrink-0" />
                <span>{isCapturing ? '黑板圖片生成中...' : '產生圖片下載'}</span>
              </button>
            </div>

            {/* Reset All Data Button */}
            <button
              id="btn-reset-all"
              type="button"
              onClick={resetAllData}
              className="w-full min-h-[44px] bg-[#f6efe2]/90 hover:bg-[#eadcc5] text-[#8f3b1e] border border-[#8a5128]/25 py-2.5 px-4 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>清空所有填寫內容</span>
            </button>

            <footer className="pt-3 text-center text-xs text-[#6e5440] select-none">
              秋色水彩森林交班黑板 · 每次開啟自動清除舊資料 · 支援圖片下載與離線開啟
            </footer>
          </main>
        </div>
      </div>

      {/* Global Toast / Modal */}
      <CustomModal modal={modal} onClose={closeModal} />
    </div>
  );
}
