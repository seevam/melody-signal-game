# Troubleshooting Guide

## Common Issues and Solutions

### 1. Blank Screen After Clicking "Start Game" ✅ FIXED

**Status:** This issue has been resolved in version 1.0.1

**Problem:** The game showed a blank screen after clicking the "Start Game" button.

**Solution Applied:**
- Fixed JSON asset loading paths (changed from `/assets/data/` to `/data/`)
- Moved JSON files to `public/data/` directory
- Added error handling and logging

**How to Verify the Fix:**
1. Run `npm install` to ensure all dependencies are installed
2. Run `npm run dev` to start the development server
3. Open http://localhost:3000 in your browser
4. Click "Start Game"
5. You should see the hospital reception level load successfully

**Debug Mode:**
- Press **F12** in your browser to open Developer Tools
- Check the **Console** tab for any errors or messages
- You should see: `Level1Scene: Starting preload...` and `Level1Scene: Preload complete`

### 2. How to Debug Asset Loading Issues

If you encounter loading problems:

1. **Open Browser Console** (F12 → Console tab)

2. **Look for these messages:**
   ```
   Level1Scene: Starting preload...
   Level1Scene: Preload complete
   Level1Scene: Starting create...
   Level config loaded: [object]
   ```

3. **Common Error Messages:**
   - `Error loading file: level1_config` → JSON file not found
     - **Solution:** Ensure `public/data/level_config/level1_config.json` exists

   - `Failed to load level1_config.json` → File path is wrong
     - **Solution:** Check that files are in `public/data/`, not `assets/data/`

   - `TypeError: Cannot read property 'environment' of null` → Config failed to load
     - **Solution:** Check JSON file syntax with a JSON validator

### 3. Game Doesn't Start Locally

**Problem:** Running `npm run dev` fails or game doesn't load

**Solutions:**

1. **Clear node_modules and reinstall:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **Clear Vite cache:**
   ```bash
   rm -rf node_modules/.vite
   npm run dev
   ```

3. **Check Node.js version:**
   ```bash
   node --version  # Should be 16.x or higher
   ```

4. **Port already in use:**
   ```bash
   # Kill process on port 3000
   lsof -ti:3000 | xargs kill -9
   npm run dev
   ```

### 4. Build Fails

**Problem:** `npm run build` produces errors

**Solutions:**

1. **Check for syntax errors:**
   - Review recent code changes
   - Look for missing imports or typos

2. **Verify all assets exist:**
   ```bash
   ls -la public/data/level_config/level1_config.json
   ls -la public/data/dialogues/level1_dialogues.json
   ```

3. **Clean and rebuild:**
   ```bash
   rm -rf dist
   npm run build
   ```

### 5. Deployed Version on Vercel Shows Blank Screen

**Problem:** Game works locally but not on Vercel

**Solutions:**

1. **Check Vercel build logs:**
   - Go to your Vercel dashboard
   - Click on your deployment
   - Check "Build Logs" for errors

2. **Verify files in deployment:**
   - In Vercel dashboard, go to "Deployments"
   - Click "View Source" to see deployed files
   - Ensure `data/` folder exists with JSON files

3. **Check browser console on deployed site:**
   - Open deployed URL
   - Press F12 → Console
   - Look for 404 errors or loading failures

4. **Redeploy:**
   ```bash
   git push origin claude/build-game-deployment-01UyRLi5UzdmozxEhNP3qqys
   # Vercel will auto-deploy if connected to GitHub
   ```

### 6. NPCs Not Appearing or Moving

**Problem:** NPCs don't show up or behave correctly

**Debug Steps:**

1. **Enable Debug Mode:**
   - Start the game
   - Press **D** key to toggle NPC vision cones
   - NPCs should show colored cones in front of them

2. **Check NPC Configuration:**
   - Open `public/data/level_config/level1_config.json`
   - Verify NPCs have valid positions and patrol points

3. **Console Errors:**
   - Check for errors like `Cannot read property 'x' of undefined`
   - This usually means config data is malformed

### 7. Controls Not Working

**Problem:** WASD or arrow keys don't move the player

**Solutions:**

1. **Click on the game canvas** first (the game needs focus)

2. **Check browser console** for keyboard event errors

3. **Try different keys:**
   - WASD for movement
   - Arrow keys for movement
   - SHIFT for sprint
   - SPACEBAR for jump
   - E for interact

### 8. Performance Issues / Low FPS

**Problem:** Game runs slowly or stutters

**Solutions:**

1. **Check hardware acceleration:**
   - Chrome: `chrome://settings` → Advanced → System → "Use hardware acceleration"
   - Firefox: `about:preferences` → Performance → "Use hardware acceleration"

2. **Disable vision cone debug mode** (Press D to toggle off)

3. **Close other browser tabs** to free up memory

4. **Update graphics drivers**

### 9. How to Enable Full Debug Mode

For comprehensive debugging:

1. **Edit `scripts/main.js`:**
   ```javascript
   physics: {
       default: 'arcade',
       arcade: {
           gravity: { y: 1200 },
           debug: true  // Change to true
       }
   }
   ```

2. **This will show:**
   - Physics body outlines
   - Collision boxes
   - Velocity vectors

3. **Remember to set back to `false` for production**

### 10. JSON Configuration Errors

**Problem:** Game crashes or objects don't appear

**How to Validate JSON:**

1. **Use an online JSON validator:**
   - Copy contents of `level1_config.json`
   - Paste into https://jsonlint.com/
   - Fix any syntax errors

2. **Common JSON mistakes:**
   - Missing commas between objects
   - Trailing commas (not allowed in JSON)
   - Unquoted property names
   - Single quotes instead of double quotes

## Getting Help

If you're still experiencing issues:

1. **Check the console** (F12 → Console) and note any error messages
2. **Take a screenshot** of the error
3. **Note the steps** that led to the error
4. **Check CHANGELOG.md** for known issues
5. **Create an issue** on GitHub with:
   - Error message
   - Screenshots
   - Browser and version
   - Steps to reproduce

## Quick Test Checklist

Before deploying, verify:

- [ ] `npm install` completes without errors
- [ ] `npm run dev` starts successfully
- [ ] Game loads in browser (no blank screen)
- [ ] Player character appears and moves
- [ ] NPCs appear and patrol
- [ ] Pressing D shows vision cones
- [ ] Can interact with receptionist (E key)
- [ ] Suspicion meter updates
- [ ] Objectives display correctly
- [ ] `npm run build` completes successfully
- [ ] `npm run preview` shows working game

## Browser Compatibility

**Tested and Working:**
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Edge 90+
- ✅ Safari 14+

**Known Issues:**
- Older browsers may not support ES6 modules
- Mobile browsers work but controls need touch support (future update)

---

**Last Updated:** 2025-11-27
**Version:** 1.0.1
