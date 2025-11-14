# Sizer - AR Measurement & 3D Modelling Application

**A modern Vue.js web-based AR modelling and measurement application.**

> Originally created for COMP3025J Augmented and Virtual Reality  
> **Now modernized with Vue 3, Vite, and Bootstrap 5!**

---

## 🎉 Latest Update (November 2025)

This application has been **completely modernized** from Vue 2 to Vue 3 with the latest technology stack!

### What's New
- ✅ **Vue 3.5** with Composition API
- ✅ **Vite 5.4** for 10-15x faster development
- ✅ **Bootstrap 5.3** (jQuery removed!)
- ✅ **A-Frame 1.6** with improved WebXR
- ✅ **Three.js 0.169** latest version
- ✅ Lightning-fast Hot Module Replacement
- ✅ Optimized production builds

---

## 📖 Introduction

Sizer is a web-based AR modelling and measurement application that allows users to:
- Freely model in a virtual environment and project into reality
- Measure length, width, and height of real objects
- Store measurements in a virtual environment
- Measure angles in 3D space

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ or 20+
- Modern browser with WebXR support

### Installation & Running

```bash
# Navigate to project directory
cd Sizer

# Install dependencies  
npm install

# Start development server (with HTTPS for AR features)
npm run dev

# Open https://localhost:8080 in your browser
```

### Build for Production

```bash
npm run build
```

---

## ✨ Features

### 🎨 Modelling
Create objects in a virtual scene with support for:
- Free movement and rotation
- Copy and duplicate objects
- Undo and clear operations
- Custom object dimensions
- Project created objects into reality via AR

### 📏 Measurement
WebXR-based real-world measurement:
- Automatic plane detection
- Measure distances between points
- Track length, width, and height
- Save measurement history

### 📐 Angle Measurement  
Measure angles in 3D space:
- Draw two lines on detected plane
- Calculate included angle automatically
- Real-time visual feedback

---

## 🌐 Examples

- **Live Demo:** [https://rtkcode.github.io/Sizer/v3](https://rtkcode.github.io/Sizer/v3)
- **Video Demo:** [https://youtu.be/qyB4y9Armi0](https://youtu.be/qyB4y9Armi0)

<p>
  <img width="15%" src="https://f000.backblazeb2.com/b2api/v1/b2_download_file_by_id?fileId=4_z9e80f94b4a0900107f1b0d1a_f1110c0081fdf5b46_d20201204_m134535_c000_v0001073_t0025">
  <img width="15%" src="https://f000.backblazeb2.com/b2api/v1/b2_download_file_by_id?fileId=4_z9e80f94b4a0900107f1b0d1a_f118632675ad91a85_d20201204_m134538_c000_v0001071_t0022">
  <img width="15%" src="https://f000.backblazeb2.com/b2api/v1/b2_download_file_by_id?fileId=4_z9e80f94b4a0900107f1b0d1a_f112b381814ee7a02_d20201204_m134540_c000_v0001062_t0006">
  <img width="15%" src="https://f000.backblazeb2.com/b2api/v1/b2_download_file_by_id?fileId=4_z9e80f94b4a0900107f1b0d1a_f10821ff21aa2afed_d20201204_m134541_c000_v0001069_t0039">
  <img width="15%" src="https://f000.backblazeb2.com/b2api/v1/b2_download_file_by_id?fileId=4_z9e80f94b4a0900107f1b0d1a_f10384f88784ca536_d20201204_m134542_c000_v0001077_t0021">
</p>

---

## 🛠️ Technology Stack

### Core Framework
- **[Vue.js 3.5](https://vuejs.org/)** - Progressive JavaScript framework
- **[Vite 5.4](https://vitejs.dev/)** - Next-generation frontend build tool
- **[Vue Router 4](https://router.vuejs.org/)** - Official routing library

### UI Framework
- **[Bootstrap 5.3](https://getbootstrap.com/)** - Modern CSS framework (no jQuery!)

### AR & 3D Libraries
- **[A-Frame 1.6](https://aframe.io/)** - Web framework for building VR/AR experiences
- **[AR.js](https://ar-js-org.github.io/AR.js-Docs/)** - Augmented Reality on the web
- **[Three.js 0.169](https://threejs.org/)** - JavaScript 3D library
- **[aframe-click-drag-component](https://github.com/jesstelford/aframe-click-drag-component)** - Click & drag for A-Frame

---

## 📂 Project Structure

```
Sizer/
├── index.html                # Entry point (Vite)
├── vite.config.js           # Vite configuration
├── package.json             # Dependencies
├── src/
│   ├── main.js              # App initialization
│   ├── App.vue              # Root component
│   ├── router/              # Vue Router
│   ├── components/          # Reusable components
│   ├── views/               # Page components
│   ├── assets/              # Static assets
│   ├── global.js            # Global utilities
│   └── history.js           # LocalStorage manager
└── public/                  # Public static files
```

---

## 📚 Documentation

Comprehensive documentation available:

- **README_MODERNIZATION.md** - Modernization overview
- **MIGRATION_GUIDE.md** - Technical migration details  
- **MIGRATION_STATUS.md** - Current status
- **REMAINING_UPDATES.md** - Final polish instructions

---

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start dev server with HMR
npm run build    # Build for production
npm run preview  # Preview production build
```

### HTTPS Development

AR features require HTTPS. Vite automatically provides this via `vite-plugin-mkcert`.

---

## 🌐 Browser Support

### Fully Supported
- Chrome/Edge 90+
- Safari 15+ (iOS)
- Samsung Internet 15+

### Required Features
- WebXR Device API
- WebGL 2.0
- Camera access
- LocalStorage

---

## 🐛 Troubleshooting

### Installation Issues

```bash
# Clear and reinstall
Remove-Item -Recurse -Force node_modules, package-lock.json
npm install
```

### AR Features Not Working
1. Ensure HTTPS is enabled
2. Grant camera permissions
3. Use supported browser
4. Check device WebXR support

---

## 📝 License

Private educational project

---

## 🙏 Credits

Built with modern open-source technologies. See package.json for complete list.

Original project by **rtkCode**  
Modernized: November 2025

---

**Ready to start? Run `npm install` then `npm run dev`!** 🚀
