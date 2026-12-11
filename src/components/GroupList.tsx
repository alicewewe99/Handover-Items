import React from 'react';
import { HandoverGroup } from '../types';
import { playHapticEffect } from '../utils/date';
import { Plus, Trash2, User, FileText } from 'lucide-react';

interface GroupListProps {
  groups: HandoverGroup[];
  onAddGroup: (name?: string, task?: string) => void;
  onRemoveGroup: (id: string) => void;
  onUpdateGroup: (id: string, field: 'name' | 'task', value: string) => void;
  onShowAlert: (msg: string, icon?: string) => void;
}

const QUICK_TAGS = [
  '早班交接完畢',
  '晚班收銀盤點',
  '冷凍庫溫度確認',
  '今日備料及叫貨',
  '店面環境清潔',
];

export const GroupList: React.FC<GroupListProps> = ({
  groups,
  onAddGroup,
  onRemoveGroup,
  onUpdateGroup,
  onShowAlert,
}) => {
  const handleRemove = (id: string) => {
    playHapticEffect();
    if (groups.length <= 1) {
      onShowAlert('至少需保留一組交班項目唷！', '⚠️');
      return;
    }
    onRemoveGroup(id);
  };

  const appendTagToTask = (groupId: string, currentTask: string, tag: string) => {
    playHapticEffect();
    const newText = currentTask.trim()
      ? `${currentTask.trim()}\n• ${tag}`
      : `• ${tag}`;
    onUpdateGroup(groupId, 'task', newText);
  };

  return (
    <div
      id="group-section-container"
      className="watercolour-card space-y-3.5 p-4 sm:p-5 backdrop-blur-xs transition-all"
    >
      <div className="flex justify-between items-center gap-2">
        <label className="text-[#4a3324] text-sm font-bold flex items-center gap-2 cursor-default">
          <User className="w-4 h-4 text-[#b8502c]" />
          <span>姓名與交班事項</span>
        </label>
        <button
          id="btn-add-group-top"
          type="button"
          onClick={() => {
            playHapticEffect();
            onAddGroup('', '');
          }}
          className="text-xs text-[#b8502c] hover:text-[#8f3b1e] font-bold px-2.5 min-h-[36px] rounded-lg hover:bg-[#b8502c]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          + 新增一組
        </button>
      </div>

      {/* Group Items */}
      <div id="group-list" className="space-y-4">
        {groups.map((group) => (
          <div
            key={group.id}
            id={`group-item-${group.id}`}
            className="group-item pt-3 pb-1 border-t border-[#8a5128]/15 first:border-t-0 first:pt-0 space-y-3 relative"
          >
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor={`name-input-${group.id}`}
                className="text-xs text-[#6e5440] font-bold flex items-center gap-1.5"
              >
                <span>🦔 填寫人 / 交接人員</span>
              </label>

              <button
                id={`btn-remove-group-${group.id}`}
                type="button"
                onClick={() => handleRemove(group.id)}
                className="text-[#b8502c] hover:text-[#8f3b1e] text-xs bg-[#fffdf8] px-2.5 min-h-[36px] rounded-lg border border-[#8a5128]/25 font-bold flex items-center gap-1 hover:bg-[#b8502c]/8 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>刪除</span>
              </button>
            </div>

            {/* Name input */}
            <input
              id={`name-input-${group.id}`}
              type="text"
              value={group.name}
              onChange={(e) => onUpdateGroup(group.id, 'name', e.target.value)}
              placeholder="輸入姓名（例如：小美、早班大華）"
              className="input-box px-3 min-h-[44px] text-sm placeholder-[#9e8978]"
            />

            {/* Task label & textarea */}
            <div className="space-y-1.5">
              <label
                htmlFor={`task-input-${group.id}`}
                className="text-xs text-[#6e5440] font-bold flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5 text-[#466043]" />
                <span>交班事項說明</span>
              </label>
              <textarea
                id={`task-input-${group.id}`}
                rows={3}
                value={group.task}
                onChange={(e) => onUpdateGroup(group.id, 'task', e.target.value)}
                placeholder="輸入對應的交班事項、顧客交代、設備狀況或待辦..."
                className="input-box p-3 text-sm placeholder-[#9e8978] resize-y leading-relaxed"
              />

              {/* Quick helper buttons */}
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                <span className="text-[11px] text-[#785c47] font-medium mr-0.5 select-none">
                  常用筆記：
                </span>
                {QUICK_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => appendTagToTask(group.id, group.task, tag)}
                    className="text-xs bg-[#f6efe2] hover:bg-[#e8dcc7] text-[#4a3324] px-2.5 min-h-[34px] rounded-lg border border-[#8a5128]/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    + {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Group Bottom Button */}
      <button
        id="btn-add-group-bottom"
        type="button"
        onClick={() => {
          playHapticEffect();
          onAddGroup('', '');
        }}
        className="w-full btn-rust min-h-[44px] px-4 py-2 text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <Plus className="w-4 h-4 stroke-[2.5]" />
        <span>新增一組 姓名與交班事項</span>
      </button>
    </div>
  );
};
