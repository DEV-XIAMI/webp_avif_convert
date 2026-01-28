# Image Format Converter | 图片格式转换工具

[English](#english) | [中文](#中文)

---

## English

### Overview

A modern, user-friendly web application for converting image formats. Easily convert WebP and AVIF images to JPEG or PNG formats directly in your browser. All processing is done locally - no files are uploaded to any server.

### ✨ Features

- **Multi-format Support**: Convert WebP, AVIF, JPG, PNG and other image formats
- **Flexible Output**: Choose between JPEG and PNG output formats
- **Quality Control**: Adjust JPEG compression quality (1-100%)
- **Batch Processing**: Convert multiple images at once
- **Drag & Drop**: Intuitive drag-and-drop interface
- **Progress Tracking**: Real-time conversion progress display
- **Auto Download**: Optional automatic download of converted images
- **Privacy First**: All processing happens locally in your browser
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Beautiful UI**: Modern gradient design with smooth animations

### 🚀 Quick Start

1. Open `index.html` in any modern web browser
2. Upload images by clicking the drop zone or dragging them in
3. Select your preferred output format (JPEG or PNG)
4. Adjust quality settings if needed
5. Click "Convert All Images" to start the conversion
6. Download the converted images

### 📁 Project Structure

```
website_20260128/
├── index.html          # HTML structure and layout
├── style.css           # Styling and responsive design
├── script.js           # Image conversion logic
└── README.md           # This file
```

### 🛠️ Technologies Used

- **HTML5**: Semantic markup and file input API
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript**: Canvas API for image conversion
- **No Dependencies**: Lightweight and standalone

### 📋 Supported Formats

**Input Formats**: WebP, AVIF, JPEG, PNG, BMP, GIF, and more

**Output Formats**: 
- JPEG (adjustable quality 1-100%)
- PNG (lossless compression)

### 💡 How It Works

1. Images are loaded as Data URLs in the browser
2. HTML5 Canvas API is used to render images
3. Images are converted to the selected format using `canvas.toDataURL()`
4. Converted images are available for immediate download
5. All processing happens in-memory without server interaction

### 🔒 Privacy & Security

- ✅ **100% Local Processing**: No data is sent to any server
- ✅ **No Cloud Storage**: Images are never stored or cached
- ✅ **No Tracking**: No analytics or cookies
- ✅ **Open Source**: Full transparency of the code

### 📱 Browser Compatibility

- Chrome/Chromium 60+
- Firefox 55+
- Safari 11+
- Edge 79+

### 🎨 Features in Detail

#### Quality Settings
- **JPEG Quality Slider**: Choose compression level (1-100%)
- **PNG**: Always lossless compression
- Visual quality indicators in results

#### Batch Processing
- Upload multiple images at once
- Process all images with same settings
- Individual delete option for each image
- Real-time progress updates

#### User Experience
- Drag-and-drop support
- Intuitive file removal
- Auto-download option
- Individual download buttons
- File size comparison before/after

### 📦 File Size

The entire application is extremely lightweight:
- HTML: < 5 KB
- CSS: < 8 KB
- JavaScript: < 6 KB
- **Total: < 20 KB** (uncompressed)

### 🚀 Deployment

Simply upload the three files to any web server:
1. Place `index.html`, `style.css`, and `script.js` in the same directory
2. Access via web browser
3. No server-side processing required
4. Works with any static file hosting (GitHub Pages, Netlify, Vercel, etc.)

### 🤝 Contributing

Feel free to fork, modify, and improve this project. Some ideas for enhancement:
- Add more output formats (WebP, AVIF)
- Batch download as ZIP
- Image cropping/resizing
- Filter effects
- Metadata preservation

### 📄 License

This project is open source and available under the MIT License.

---

## 中文

### 项目简介

一款现代、用户友好的图片格式转换网络应用程序。直接在浏览器中轻松将 WebP 和 AVIF 图片转换为 JPEG 或 PNG 格式。所有处理都在本地完成 - 不会上传任何文件到服务器。

### ✨ 功能特性

- **多格式支持**：支持 WebP、AVIF、JPG、PNG 等格式转换
- **灵活输出**：可选择输出为 JPEG 或 PNG 格式
- **质量控制**：调整 JPEG 压缩质量（1-100%）
- **批量处理**：一次转换多张图片
- **拖拽上传**：直观的拖拽上传界面
- **进度显示**：实时转换进度动画
- **自动下载**：可选择自动下载转换后的图片
- **隐私优先**：所有处理完全在本地浏览器进行
- **响应式设计**：完美适配桌面端和移动设备
- **美观界面**：现代渐变设计配合流畅动画

### 🚀 快速开始

1. 在任何现代浏览器中打开 `index.html`
2. 通过点击上传区或拖拽上传图片
3. 选择输出格式（JPEG 或 PNG）
4. 按需调整质量设置
5. 点击"转换所有图片"开始转换
6. 下载转换后的图片

### 📁 项目结构

```
website_20260128/
├── index.html          # HTML 页面结构和布局
├── style.css           # 样式设计和响应式布局
├── script.js           # 图片转换逻辑
└── README.md           # 本文件
```

### 🛠️ 技术栈

- **HTML5**：语义化标记和文件输入 API
- **CSS3**：现代 CSS 样式（Flexbox 和 Grid）
- **JavaScript**：Canvas API 用于图片转换
- **无依赖**：轻量级独立应用

### 📋 支持的格式

**输入格式**：WebP、AVIF、JPEG、PNG、BMP、GIF 等

**输出格式**：
- JPEG（可调整质量 1-100%）
- PNG（无损压缩）

### 💡 工作原理

1. 图片在浏览器中加载为 Data URLs
2. 使用 HTML5 Canvas API 渲染图片
3. 使用 `canvas.toDataURL()` 转换为选定格式
4. 转换后的图片可立即下载
5. 所有处理都在内存中进行，无服务器交互

### 🔒 隐私与安全

- ✅ **100% 本地处理**：不向任何服务器发送数据
- ✅ **无云存储**：图片永不存储或缓存
- ✅ **无追踪**：无分析、无 Cookie
- ✅ **开源透明**：完全开放的源代码

### 📱 浏览器兼容性

- Chrome/Chromium 60+
- Firefox 55+
- Safari 11+
- Edge 79+

### 🎨 功能详解

#### 质量设置
- **JPEG 质量滑块**：选择压缩级别（1-100%）
- **PNG 格式**：始终采用无损压缩
- 结果中显示视觉质量指示

#### 批量处理
- 一次上传多张图片
- 用相同设置处理所有图片
- 每张图片可单独删除
- 实时进度更新

#### 用户体验
- 拖拽支持
- 直观的文件删除
- 自动下载选项
- 个别下载按钮
- 转换前后文件大小对比

### 📦 文件大小

整个应用程序非常轻量级：
- HTML：< 5 KB
- CSS：< 8 KB
- JavaScript：< 6 KB
- **总计：< 20 KB**（未压缩）

### 🚀 部署方式

只需上传三个文件到任何网络服务器：
1. 将 `index.html`、`style.css` 和 `script.js` 放在同一目录中
2. 用浏览器访问
3. 无需后端处理
4. 支持任何静态文件托管（GitHub Pages、Netlify、Vercel 等）

### 🤝 贡献

欢迎 Fork、修改和改进此项目。以下是一些改进想法：
- 支持更多输出格式（WebP、AVIF）
- 批量下载为 ZIP
- 图片裁剪/缩放
- 滤镜效果
- 保留元数据

### 📄 许可证

本项目采用 MIT 开源许可证。

---

## Version History | 版本历史

**v1.0.0** (2026-01-28)
- Initial release | 初始版本发布
- Support WebP, AVIF, JPEG, PNG conversion | 支持 WebP、AVIF、JPEG、PNG 转换
- Quality adjustment for JPEG | JPEG 质量调整
- Batch processing | 批量处理
- Responsive design | 响应式设计

---

**Made with ❤️ | 用爱心制作**
