
import React from 'react';
import { Download, Image as ImageIcon } from 'lucide-react';

interface PreviewSectionProps {
  resultUrl: string | null;
}

export const PreviewSection: React.FC<PreviewSectionProps> = ({ resultUrl }) => {
  const handleDownload = () => {
    if (!resultUrl) return;
    const link = document.createElement('a');
    link.download = `stitched-subtitle-${Date.now()}.png`;
    link.href = resultUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!resultUrl) {
    return (
      <div className="w-full h-full min-h-[400px] bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400">
        <ImageIcon size={48} className="mb-4 opacity-50" />
        <div className="text-center">
          <p className="font-medium">预览将显示在这里</p>
          <p className="text-sm opacity-70">Preview will appear here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 bg-gray-900 rounded-lg overflow-hidden flex items-center justify-center relative group p-4 border border-gray-700">
        <img 
          src={resultUrl} 
          alt="Preview" 
          className="max-w-full max-h-full object-contain shadow-2xl"
        />
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
             {/* Could add zoom controls here */}
        </div>
      </div>
      
      <div className="mt-4 flex justify-end">
        <button
          onClick={handleDownload}
          className="flex flex-col items-center gap-1 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-sm transition-colors"
        >
          <div className="flex items-center gap-2">
            <Download size={18} />
            <span className="font-medium">下载图片</span>
          </div>
          <span className="text-[10px] opacity-80">Download Image</span>
        </button>
      </div>
    </div>
  );
};
