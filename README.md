# ✧ Premium Photo Discovery App | By Vaibhav Harit

This gallery is a state-of-the-art photo application designed for high-performance visual discovery. Built with a focus on immersive user experience, it combines cutting-edge frontend technologies with sophisticated design patterns.

---
View :- https://photo-gallery-web-app-chi.vercel.app/
--- 

## 💎 Premium Experience

The application isn't just a gallery; it's a curated exhibition platform.
- **Micro-interactions**: Powered by Framer Motion for organic, fluid transitions.
- **Glassmorphism Design**: Elegant translucent layers and backdrop blurs.
- **Immersive Lightbox**: Cinematic full-screen view with artist metadata.
- **Dynamic Theming**: Sophisticated dark mode with animated radial gradients.
- **Adaptive Architecture**: Flawless performance across all viewport sizes.

## 🛠️ Engineering Excellence

### Tech Stack
- **Core**: React 19 (Latest)
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Styling**: Tailwind CSS (JIT Engine)
- **Build**: Vite 8 (Ultra-fast HMR)

### Architecture Patterns
- **State Orchestration**: Managed via `useReducer` for robust, predictable "Favorite" logic.
- **Resource Management**: Custom `useFetchPhotos` hook with error handling and loading states.
- **Performance Tuning**: Strategic use of `useMemo` for Author filtering and `useCallback` for event handlers.
- **Storage Strategy**: LocalStorage persistence ensuring a contiguous user experience across sessions.

## 🚀 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Launch Experience**:
   ```bash
   npm run dev
   ```

3. **Production Optimization**:
   ```bash
   npm run build
   ```

---

## 📈 Dev Logic & Optimization

- **Filter Engine**: Implemented via `useMemo` to ensure author searches are computed only when the search term or photo list changes, preventing unnecessary heavy computations during re-renders.
- **State Reduction**: `useReducer` handles the complex toggle logic for favorites, making the codebase scalable and easier to unit test.
- **Responsive Mastery**: Utilizes a dynamic grid pattern (`1/2/3/4` columns) that shifts based on content importance and screen real estate.

---
*Created as a premium flagship project by Vaibhav Harit.*
