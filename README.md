# Clo-set Store Clone

A modern **React + TypeScript + Vite** application that replicates the **Clo-set virtual fashion store** experience.  
This project demonstrates advanced front-end features including filtering, sorting, responsive grid layout, infinite scroll, and Redux state management.

---

## 🚀 Tech Stack
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) for bundling + HMR
- [Redux Toolkit](https://redux-toolkit.js.org/) for state management
- [React Router](https://reactrouter.com/) for routing
- [Axios](https://axios-http.com/) for API requests
- [rc-slider](https://www.npmjs.com/package/rc-slider) for price range filter
- [React Infinite Scroll Component](https://www.npmjs.com/package/react-infinite-scroll-component)

---

## ✨ Features
- 🔍 **Search & Filter**
  - Filter by **Paid / Free / View Only**
  - Price range slider (only active if "Paid" is selected)
  - Reset filters in one click
- 📊 **Sorting**
  - By **Item Name** (default)
  - By **Higher Price**
  - By **Lower Price**
- 📱 **Responsive Grid Layout**
  - 4 columns (desktop ≥1200px)
  - 3 columns (tablet)
  - 2 columns (phablet)
  - 1 column (mobile)
- ♻️ **Infinite Scroll** for seamless content loading
- ⏳ **Skeleton UI** while loading
- 🗃 **Redux Persisted Filters** for smooth user experience

---

## 📦 Installation

```bash
# Clone the repo
git clone https://github.com/venkatbalaji87/clo-virtual-fashion
cd clo-virtual-fashion

# Install dependencies
npm install

# Start development server
npm run dev
