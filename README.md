# BMAD Architect - Signal Game

A stealth-based 2D side-scrolling investigation game where you play as Finn, investigating the mysterious death of your sister Fiona at Saint Cross Hospital.

## 🎮 Game Features

- **Stealth Gameplay**: Avoid detection while investigating the hospital
- **Dynamic NPC AI**: NPCs with patrol patterns, vision cones, and detection systems
- **Suspicion System**: Manage your suspicion level to avoid getting caught
- **Multiple Objectives**: Complete primary and secondary objectives
- **Dialogue System**: Interactive conversations with NPCs
- **Stamina Management**: Balance running and walking to conserve energy

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm installed
- A Vercel account (for deployment)

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   The game will automatically open at `http://localhost:3000`

## 🎯 Controls

- **Movement**: WASD or Arrow Keys
- **Sprint**: Hold SHIFT (uses stamina)
- **Jump**: SPACEBAR or W/Up Arrow
- **Interact**: E key
- **Crouch**: S/Down Arrow
- **Debug Mode**: Press D to toggle NPC vision cones

## 📦 Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

To preview the production build:
```bash
npm run preview
```

## ☁️ Deployment to Vercel

### Method 1: Automatic Deployment (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **For production deployment:**
   ```bash
   vercel --prod
   ```

### Method 2: Deploy via Git (Easiest)

1. Push your code to GitHub:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. Go to [vercel.com](https://vercel.com)

3. Click "New Project"

4. Import your GitHub repository

5. Vercel will auto-detect the Vite framework and configure everything

6. Click "Deploy"

Your game will be live at: `https://your-project-name.vercel.app`

### Method 3: Deploy via Vercel Dashboard

1. Build the project locally:
   ```bash
   npm run build
   ```

2. Go to [vercel.com](https://vercel.com)

3. Drag and drop the `dist` folder

4. Your game is now live!

## 🎮 Game Levels

### Level 1: Reception (Current)

**Objectives:**
- Enter Saint Cross Hospital
- Complete registration at reception
- Obtain visitor pass
- Find hospital map
- Retrieve Fiona's admission papers

**NPCs:**
- Sarah (Receptionist) - Stationary with look pattern
- Marcus (Security Guard) - Patrols the staff area
- William (Ally) - Provides helpful hints

## 🛠️ Project Structure

```
melody-signal-game/
├── assets/
│   ├── sprites/         # Character and environment sprites
│   ├── audio/           # Music and sound effects
│   ├── fonts/           # Game fonts
│   └── data/            # JSON configuration files
│       ├── dialogues/   # NPC dialogue trees
│       ├── evidence/    # Evidence data
│       └── level_config/ # Level configurations
├── scripts/
│   ├── core/            # Core game systems
│   ├── player/          # Player controller
│   ├── systems/         # Game systems (stealth, evidence)
│   ├── ai/              # NPC AI controllers
│   ├── ui/              # UI components
│   └── levels/          # Level scenes
├── public/              # Static assets
├── index.html           # Entry point
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
└── vercel.json          # Vercel deployment config
```

## 🔧 Technology Stack

- **Game Engine**: Phaser 3
- **Build Tool**: Vite
- **Deployment**: Vercel
- **Language**: JavaScript (ES6+)

## 🎨 Development Roadmap

### Current Features (v1.0)
- ✅ Level 1: Reception area
- ✅ Player movement and controls
- ✅ Basic NPC AI with vision cones
- ✅ Stealth and suspicion system
- ✅ HUD with objectives and meters
- ✅ Dialogue system
- ✅ Interaction system

### Planned Features
- 🔲 Level 2: Mortuary
- 🔲 Level 3: Records Room
- 🔲 Custom sprite artwork
- 🔲 Sound effects and music
- 🔲 Save/Load system
- 🔲 Achievement system
- 🔲 Mobile touch controls
- 🔲 Multiple endings

## 🐛 Debugging

Press **D** during gameplay to toggle vision cone visualization for NPCs. This helps understand detection mechanics.

## 📝 Game Design Notes

This game is based on the comprehensive BMAD Architect Technical Specification. The current implementation includes:

- **Stealth Mechanics**: NPCs have detection ranges and angles
- **Suspicion System**: Actions increase/decrease suspicion
- **Stamina System**: Running drains stamina which regenerates over time
- **Dialogue Trees**: Branching conversations with consequences
- **Objectives**: Track primary and optional objectives

## 🤝 Contributing

This is a single-player narrative game. Contributions for bug fixes and enhancements are welcome!

## 📄 License

MIT License - Feel free to use this code for learning purposes.

## 🎯 Tips for Players

1. **Watch NPC patterns**: Study their movement before making your move
2. **Manage stamina**: Don't run everywhere - you'll need stamina to escape
3. **Use dialogue wisely**: Choose responses carefully to avoid raising suspicion
4. **Hide when detected**: Find cover to lower your suspicion level
5. **Explore thoroughly**: Optional objectives provide hints and lore

## 🔗 Links

- **Play the game**: [Your Vercel URL will appear here after deployment]
- **Report bugs**: Use GitHub Issues
- **Documentation**: See `/docs` folder (coming soon)

---

**Made with ❤️ using Phaser 3 and Vite**

*"The truth is hidden somewhere in these halls..."*
