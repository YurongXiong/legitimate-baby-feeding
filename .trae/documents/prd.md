## 1. 产品概述
开发一个网页工具，用于为任意图片添加底部多行字幕，所有行共享同一背景条，通过水平分隔线形成"切割感"，并支持导出。

目标用户：自媒体作者、设计师、社交媒体运营人员。
关键价值：快速生成专业级字幕效果，提升内容视觉质量。

## 2. 核心功能

### 2.1 功能模块
本工具包含以下主要页面：
1. **编辑页面**：图片上传、字幕编辑、样式调整、实时预览。
2. **导出页面**：格式选择、质量设置、水印配置、下载功能。

### 2.2 页面详情

| 页面名称 | 模块名称 | 功能描述 |
|---------|---------|----------|
| 编辑页面 | 图片上传 | 支持拖拽/点击上传PNG/JPG/WebP格式图片，显示图片尺寸信息 |
| 编辑页面 | 字幕容器 | 设置统一背景条：颜色、透明度、圆角、阴影、边框样式 |
| 编辑页面 | 文本编辑 | 添加/删除文本行，设置字体、大小、颜色、行距、对齐方式 |
| 编辑页面 | 分隔线 | 启用/禁用分隔线，调整颜色、粗细、线型、缩进距离 |
| 编辑页面 | 实时预览 | 所见即所得预览，支持缩放和拖拽调整位置 |
| 编辑页面 | 预设管理 | 保存/加载样式预设，重置默认设置 |
| 导出页面 | 格式选择 | 选择PNG（支持透明）或JPEG格式，设置导出质量 |
| 导出页面 | 分辨率设置 | 支持1x/2x/3x倍率导出，保持原图分辨率 |
| 导出页面 | 水印配置 | 添加角标水印，设置位置、透明度、大小 |
| 导出页面 | 下载功能 | 一键下载生成的图片到本地 |

## 3. 核心流程

### 用户操作流程
1. 用户上传图片 → 2. 添加字幕文本行 → 3. 调整统一背景样式 → 4. 配置分隔线效果 → 5. 实时预览效果 → 6. 选择导出设置 → 7. 下载成品图片

```mermaid
graph TD
    A[上传图片] --> B[添加字幕文本]
    B --> C[调整背景样式]
    C --> D[配置分隔线]
    D --> E[实时预览]
    E --> F[选择导出设置]
    F --> G[下载图片]
    
    H[预设管理] --> C
    I[重置默认] --> C
```

## 4. 用户界面设计

### 4.1 设计风格
- **主色调**：深色模式，背景#1a1a1a，强调色#00d4ff
- **按钮样式**：圆角矩形，悬停效果，主要操作为实心按钮
- **字体**：系统默认无衬线字体，主要文字14-16px，标题18-20px
- **布局风格**：左侧画布预览区占60%，右侧属性面板占40%
- **图标风格**：简洁线性图标，使用开源图标库

### 4.2 页面设计概述

| 页面名称 | 模块名称 | UI元素 |
|---------|---------|----------|
| 编辑页面 | 图片上传 | 拖拽区域带虚线边框，上传按钮，图片缩略图显示 |
| 编辑页面 | 字幕容器 | 背景颜色选择器，透明度滑块，圆角设置，阴影开关 |
| 编辑页面 | 文本编辑 | 文本输入框列表，字体选择下拉框，大小滑块，颜色选择器 |
| 编辑页面 | 分隔线 | 启用开关，颜色选择器，粗细滑块，线型选择 |
| 编辑页面 | 实时预览 | Canvas画布，缩放控制条，位置调整手柄 |
| 导出页面 | 格式选择 | 单选按钮组，质量滑块（JPEG时显示） |
| 导出页面 | 分辨率设置 | 倍率选择按钮组，分辨率信息显示 |
| 导出页面 | 水印配置 | 水印开关，位置选择器，透明度滑块，大小滑块 |

### 4.3 响应式设计
- 桌面端优先设计，支持1920x1080及以上分辨率
- 面板可折叠，支持小屏设备基本操作
- 触控友好的按钮尺寸（最小44x44px）

## 5. 技术架构

### 5.1 技术栈
- **前端**：React@18 + TypeScript + Tailwind CSS@3 + Vite
- **初始化工具**：vite-init
- **后端**：无（纯前端应用）
- **核心库**：HTML5 Canvas API，File API，Canvas-to-Blob

### 5.2 主要路由
| 路由 | 用途 |
|-----|------|
| / | 编辑页面，主要工作区域 |
| /export | 导出页面，下载设置 |

### 5.3 核心数据模型
```typescript
interface Project {
  image: {
    src: string;
    width: number;
    height: number;
    scale: number;
  };
  container: {
    backgroundColor: string;
    backgroundAlpha: number;
    borderRadius: number;
    paddingX: number;
    paddingY: number;
    yOffset: number;
    shadow: boolean;
    border: boolean;
    borderColor: string;
    borderWidth: number;
  };
  textLines: TextLine[];
  separators: {
    enabled: boolean;
    color: string;
    alpha: number;
    width: number;
    style: 'solid' | 'dashed';
    insetX: number;
    showTop: boolean;
    showBottom: boolean;
  };
  export: {
    format: 'png' | 'jpeg';
    quality: number;
    scale: 1 | 2 | 3;
    watermark: {
      enabled: boolean;
      text: string;
      position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
      alpha: number;
      size: number;
    };
  };
}

interface TextLine {
  text: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: 'normal' | 'bold' | 'lighter';
  color: string;
  align: 'left' | 'center' | 'right';
  lineHeight: number;
  letterSpacing: number;
  shadow: boolean;
}
```

## 6. 默认配置
- **示例文本**：
  1. 别吵
  2. 我在给自己写钓鱼网站呢
  3. 对，这年头
  4. 咱们猫咪都能自己写代码了
- **字体**：系统无衬线字体，16px，中等字重，白色(#FFFFFF)
- **背景**：黑色(#000000)，透明度0.4，圆角8px，左右内边距24px
- **分隔线**：启用，白色，透明度0.8，1px实线，全宽显示
- **位置**：距离底部24px，上下内边距16px