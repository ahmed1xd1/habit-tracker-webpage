# ✨ Habit Tracker Web

A modern, minimalist, and highly functional habit tracker built for consistency. This application uses a "classic paper" aesthetic combined with modern productivity features to help you build and maintain your daily habits.

## 🚀 Features

- **Weekly-First Tracking**: View your progress in 7-day blocks, making your goals feel manageable and focused.
- **🛡️ Shield System**: Use a limited number of "Shields" per month to protect your streaks on days when life gets in the way.
- **🌓 Adaptive Dark Mode**: Seamlessly toggle between Light and Dark modes. Your preference is saved automatically and respects your system settings by default.
- **📊 Habits Insights**: Visualize your consistency with completion rates and "Best Streak" counters for every habit.
- **📝 Journaling & Notes**: Keep context for your habits. Add daily notes to track your thoughts or obstacles for specific habits.
- **🎨 Dynamic Themes**: Each week features a unique accent color (Teal, Rose, Gold, Indigo) to keep the experience fresh.
- **📱 Responsive Design**: Optimized for both desktop and mobile web browsing.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (Using the new CSS-first configuration)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: Custom React Hooks (`useHabits`)

## 🏗️ Project Structure

- `src/components/`: Modular UI components (Header, SummaryCard, HabitRow, etc.)
- `src/hooks/`: Business logic and state management (`useHabits.js`)
- `src/App.jsx`: Main application assembly and layout
- `src/index.css`: Tailwind v4 configuration and global styles

## ⚡ Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

---

Created with ❤️ by Gemini CLI
