export type Language = 'en' | 'zh';

export const translations = {
  en: {
    title: "GridAnim Studio",
    subtitle: "Split Sheet Animator",
    version: "Optimized Exporter",
    upload: {
      title: "Upload Image",
      desc: "Drag & drop or click to select",
      rec: "Recommended: 1:1 Aspect Ratio"
    },
    controls: {
      settings: "Editor Settings",
      grid: "Grid Layout",
      frames: "Total Frames",
      limit: "Active Frames",
      limitDesc: "Loop & Export Limit",
      speed: "Playback Speed",
      slow: "Slow",
      fast: "Fast",
      stripConfig: "Export Size Config",
      pixelSize: "Frame Size (px)",
      matte: "White Background",
      matteDesc: "Fixes black borders in video players.",
      start: "Start Animation",
      stop: "Stop Animation",
      exportGif: "Export GIF",
      exportStrip: "Export Horizontal Strip",
      exportZip: "Export Frames (ZIP)",
      reset: "Reset / New Image"
    },
    views: {
      source: "Source Image & Grid",
      output: "Animation Output",
      waiting: "Waiting for input...",
      hint: "The grid highlights the current frame being played.",
      frameInfo: (current: number, total: number) => `Frame ${current} of ${total}`
    },
    footer: "Optimized for 1:1 Sprite Sheets.",
    gif: {
      init: "Initializing encoder...",
      render: (count: number) => `Rendering ${count} frames...`,
      encode: "Encoding GIF...",
      progress: (p: number) => `Encoding: ${p}%`
    },
    zip: {
      init: "Preparing frames...",
      compress: "Compressing ZIP...",
    }
  },
  zh: {
    title: "网格动画编辑器",
    subtitle: "雪碧图切片动画工具",
    version: "优化导出质量",
    upload: {
      title: "上传图片",
      desc: "拖拽或点击上传",
      rec: "推荐：1:1 比例"
    },
    controls: {
      settings: "编辑器设置",
      grid: "网格布局",
      frames: "总帧数",
      limit: "有效帧数",
      limitDesc: "循环与导出范围",
      speed: "播放速度",
      slow: "慢",
      fast: "快",
      stripConfig: "导出尺寸设置",
      pixelSize: "单帧尺寸 (px)",
      matte: "白色背景 (Matte)",
      matteDesc: "修复播放器中的黑色边框问题。",
      start: "开始播放",
      stop: "停止播放",
      exportGif: "导出 GIF 动图",
      exportStrip: "导出横排长图",
      exportZip: "导出分帧图片 (ZIP)",
      reset: "重置 / 上传新图",
    },
    views: {
      source: "原图 & 网格",
      output: "动画预览",
      waiting: "等待图片输入...",
      hint: "网格高亮显示当前播放的帧。",
      frameInfo: (current: number, total: number) => `第 ${current} 帧 / 共 ${total} 帧`
    },
    footer: "专为 1:1 精灵图优化",
    gif: {
      init: "初始化编码器...",
      render: (count: number) => `正在渲染 ${count} 帧...`,
      encode: "正在编码 GIF...",
      progress: (p: number) => `编码进度: ${p}%`
    },
    zip: {
      init: "正在处理分帧...",
      compress: "正在压缩 ZIP...",
    }
  }
};