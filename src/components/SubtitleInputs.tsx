
import React from 'react';
import { Plus, Trash2, GripVertical } from 'lucide-react';

interface SubtitleInputsProps {
  texts: string[];
  onChange: (newTexts: string[]) => void;
}

export const SubtitleInputs: React.FC<SubtitleInputsProps> = ({ texts, onChange }) => {
  const handleChange = (index: number, value: string) => {
    const newTexts = [...texts];
    newTexts[index] = value;
    onChange(newTexts);
  };

  const handleAdd = () => {
    onChange([...texts, '']);
  };

  const handleDelete = (index: number) => {
    if (texts.length <= 1) {
        // Don't delete the last one, maybe just clear it
        handleChange(0, '');
        return;
    }
    const newTexts = texts.filter((_, i) => i !== index);
    onChange(newTexts);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-medium text-gray-700">台词列表</h3>
          <p className="text-xs text-gray-400">Subtitle Lines</p>
        </div>
        <span className="text-xs text-gray-500">{texts.length} 行 / lines</span>
      </div>
      
      <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
        {texts.map((text, index) => (
          <div key={index} className="flex items-center gap-2 group">
            <div className="text-xs text-gray-400 w-4 text-center select-none">
              {index + 1}
            </div>
            <input
              type="text"
              value={text}
              onChange={(e) => handleChange(index, e.target.value)}
              placeholder={index === 0 ? "第一行 (显示在原图上) / First line" : "输入台词... / Enter subtitle..."}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={() => handleDelete(index)}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
              title="Delete line"
              disabled={texts.length === 1 && index === 0 && text === ''}
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={handleAdd}
        className="w-full flex flex-col items-center justify-center py-2 border-2 border-dashed border-gray-300 rounded-md text-gray-600 hover:border-blue-500 hover:text-blue-500 hover:bg-blue-50 transition-all"
      >
        <div className="flex items-center gap-2 text-sm font-medium">
          <Plus size={16} />
          <span>添加一行</span>
        </div>
        <span className="text-xs opacity-70">Add Line</span>
      </button>
    </div>
  );
};
