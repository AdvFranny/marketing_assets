# 🌟 Premium Marketing Asset Platform

A high-performance, visually stunning React SPA (Single Page Application) designed for managing and showcasing marketing assets like banners, product demos, and brand resources. 

Built specifically with a **Premium Dark Mode** aesthetic, featuring smooth glassmorphism, glowing edge accents, and Framer Motion micro-animations to elevate the user experience.

---

## ✨ Key Features

- **🚀 Dual-System Architecture**: 
  - **Public Gallery (`/`)**: A clean, read-only interface for browsing materials safely.
  - **Admin Studio (`/#/admin`)**: A fully featured management console protected by a passcode wall.
- **🛡️ Secure Routing**: Seamlessly blocks unauthorized access to the admin portal, making it completely safe to host on static servers like GitHub Pages.
- **📸 Smart Clipboard Integration**: Instantly create new asset cards by simply pressing `Ctrl+V` (or `Cmd+V`) to paste a screenshot directly into the system.
- **🔗 External Cloud Support**: Attach Dropbox (or Google Drive) links directly to visual asset cards for 1-click source file downloads.
- **💾 Auto-Persistence**: Built-in LocalStorage integration ensures any assets you upload or delete confidently persist across browser reloads without needing a dedicated backend.
- **🔍 Quick Search**: Real-time filtering by asset names and tags.

## 🛠️ Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS (v3.4) + Custom CSS for scrollbars & deep glass effects
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router (`HashRouter` for GitHub Pages compatibility)
- **Deployment Automation**: `gh-pages` npm plugin

---

## 🚀 Quick Start (Local Development)

1. **Clone the repository**:
   ```bash
   git clone https://github.com/AdvFranny/marketing_assets.git
   cd marketing_assets/frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the Vite development server**:
   ```bash
   npm run dev
   ```

4. **Access the application**:
   - 🌐 **Public View**: `http://localhost:5173/`
   - 🔒 **Admin View**: `http://localhost:5173/#/admin` (Default Passcode: `admin123`)

---

## 📦 Deployment (GitHub Pages)

This project is fully automated for GitHub Pages publishing. To deploy updates after modifying code:

1. Make sure you are in the `frontend` directory in your terminal.
2. Run the 1-click deployment script:
   ```bash
   npm run deploy
   ```
This will automatically build the `dist/` folder and push the optimized bundle straight to the `gh-pages` branch. Your changes will be live on `https://AdvFranny.github.io/marketing_assets/` within 1-2 minutes!

---

## 🖌️ Design Philosophy
The interface relies heavily on a custom tokenized color palette (`dark-950` to `dark-600`) configured inside `tailwind.config.js`. It extensively leverages `backdrop-blur` utilities to contrast glowing, highly-saturated primary buttons against deep blacks, ensuring the "Premium" tone feels cohesive, dynamic, and extremely modern across all breakpoints.
