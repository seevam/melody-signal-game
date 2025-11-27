# Quick Start Guide

Get the BMAD Architect Signal Game running in 3 minutes! 🚀

## Prerequisites

- Node.js 16+ installed ([Download](https://nodejs.org/))
- A modern web browser (Chrome, Firefox, Edge, Safari)

## Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The game will be available at: **http://localhost:3000**

### 3. Play the Game!
- Click "START GAME" on the menu screen
- Use **WASD** or **Arrow Keys** to move
- Press **SHIFT** to sprint (watch your stamina!)
- Press **SPACEBAR** to jump
- Press **E** to interact with NPCs and objects

## Debug Mode

Press **D** during gameplay to toggle NPC vision cones (helps you understand detection mechanics)

## Building for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

To preview the production build:
```bash
npm run preview
```

## Deploy to Vercel

### Option 1: One-Click Deploy
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Click "Deploy"

### Option 2: CLI Deploy
```bash
npm install -g vercel
vercel login
vercel --prod
```

## Troubleshooting

**Blank screen?** Check `TROUBLESHOOTING.md` for solutions.

**Quick fix for most issues:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## Game Controls Reference

| Action | Keys |
|--------|------|
| Move Left/Right | A/D or ← → |
| Jump | W/Space or ↑ |
| Crouch | S or ↓ |
| Sprint | Hold SHIFT |
| Interact | E |
| Debug Vision | D |

## Objectives (Level 1)

✅ Enter the hospital
✅ Talk to the receptionist
✅ Complete registration
✅ Find the hospital map
✅ Get Fiona's admission papers

**Pro Tip:** Keep your suspicion level below 75% to avoid getting caught!

## Need Help?

- Check `TROUBLESHOOTING.md` for detailed debugging
- Check `README.md` for full documentation
- Open browser console (F12) to see error messages

---

**Ready to investigate? Let's find out what happened to Fiona!** 🕵️
