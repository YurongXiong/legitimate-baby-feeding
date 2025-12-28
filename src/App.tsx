import React, { useState, useEffect, useCallback } from 'react';
import { Upload, Github } from 'lucide-react';
import { ImageWorkspace } from './components/ImageWorkspace';
import { SubtitleInputs } from './components/SubtitleInputs';
import { PreviewSection } from './components/PreviewSection';
import { ExampleShowcase } from './components/ExampleShowcase';
import { Logo } from './components/Logo';
import { generateStitchedImage } from './utils/imageProcessor';

function App() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [splitY, setSplitY] = useState<number>(0);
  const [texts, setTexts] = useState<string[]>(['']);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          setImage(img);
          setSplitY(Math.floor(img.height * 0.8)); // Default to bottom 20%
          // Reset texts if needed, or keep them
          if (texts.length === 0) setTexts(['']);
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const generate = useCallback(async () => {
    if (!image) return;
    setIsGenerating(true);
    try {
      // Small delay to allow UI to update if needed, and debounce
      await new Promise(resolve => requestAnimationFrame(resolve));
      const url = generateStitchedImage({
        image,
        splitY,
        texts
      });
      setResultUrl(url);
    } catch (error) {
      console.error("Generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  }, [image, splitY, texts]);

  // Debounce generation
  useEffect(() => {
    const timer = setTimeout(() => {
      generate();
    }, 100);
    return () => clearTimeout(timer);
  }, [generate]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo />
            <div className="hidden sm:flex flex-col">
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 leading-tight">
                字幕生成器
              </h1>
              <span className="text-[10px] text-gray-500 font-medium tracking-wide">
                Subtitle Generator
              </span>
            </div>
          </div>
          <a 
            href="#" 
            className="text-gray-500 hover:text-gray-900 transition-colors"
            title="View on GitHub"
          >
            <Github size={20} />
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        
        {!image ? (
          // Empty State / Upload
          <div className="max-w-xl mx-auto mt-20 text-center">
            <div className="bg-white p-10 rounded-2xl shadow-sm border-2 border-dashed border-gray-300 hover:border-blue-500 transition-colors cursor-pointer relative group">
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleImageUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Upload size={32} />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-1">上传电影截图</h2>
              <p className="text-gray-500 text-sm">Upload Movie Screenshot</p>
              <p className="text-gray-400 text-xs mt-2">点击或拖拽图片到此处开始 / Click or drag and drop an image here to start</p>
            </div>
          </div>
        ) : (
          // Editor Layout
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-8rem)]">
            
            {/* Left Panel: Preview */}
            <div className="lg:col-span-7 flex flex-col h-full min-h-[500px]">
              <div className="flex items-center justify-between mb-4">
                <div className="flex flex-col">
                  <h2 className="text-lg font-semibold flex items-center gap-2">
                    预览
                    {isGenerating && <span className="text-xs font-normal text-gray-500 animate-pulse">更新中...</span>}
                  </h2>
                  <span className="text-xs text-gray-500">Preview</span>
                </div>
              </div>
              <div className="flex-1 overflow-hidden">
                <PreviewSection resultUrl={resultUrl} />
              </div>
            </div>

            {/* Right Panel: Controls */}
            <div className="lg:col-span-5 flex flex-col gap-6 overflow-y-auto pr-2 pb-20">
              
              {/* Card 1: Source & Split */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-800">源图片</h3>
                    <span className="text-xs text-gray-500">Source Image</span>
                  </div>
                  <label className="flex flex-col items-end cursor-pointer group">
                    <span className="text-xs text-blue-600 hover:underline">更换图片</span>
                    <span className="text-[10px] text-blue-400 group-hover:underline">Change Image</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>
                <div className="border border-gray-100 rounded-lg overflow-hidden bg-gray-50 relative">
                  <ImageWorkspace 
                    image={image} 
                    splitY={splitY} 
                    onSplitChange={setSplitY} 
                  />
                </div>
                <div className="mt-2 text-xs text-gray-500 flex flex-col">
                  <span>拖动蓝线设置字幕区域高度。</span>
                  <span className="text-gray-400">Drag the blue line to set the subtitle area height.</span>
                </div>
              </div>

              {/* Card 2: Subtitles */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                <SubtitleInputs texts={texts} onChange={setTexts} />
              </div>

            </div>
          </div>
        )}
      </main>

      {/* Example Showcase Section */}
      <ExampleShowcase />
    </div>
  );
}

export default App;
