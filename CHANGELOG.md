# Changelog

All notable changes to this project will be documented in this file.

## [1.0.1] - 2025-11-27

### Fixed
- **Critical Bug**: Fixed blank screen issue after clicking "Start Game" button
  - Fixed JSON asset loading paths (changed from `/assets/data/` to `/data/`)
  - Moved JSON configuration files to `public/data/` directory for proper Vite serving
  - Added error handling and logging to Level1Scene preload and create methods
  - Fixed player sprite creation to create texture before sprite initialization
  - Fixed NPC sprite creation to avoid duplicate texture generation
  - Added checks to prevent texture recreation if it already exists

### Added
- Console logging for debugging asset loading
- Error messages displayed on screen if critical assets fail to load
- Better error handling in scene initialization

### Technical Details
The blank screen was caused by:
1. Incorrect asset paths for JSON files (Vite serves static files from `public/`, not `assets/`)
2. Potential issues with sprite texture generation timing

## [1.0.0] - 2025-11-27

### Initial Release
- Complete Level 1: Hospital Reception
- Player controller with movement, jumping, stamina system
- Stealth system with suspicion meter
- NPC AI with vision cones and patrol patterns
- Dialogue system with branching conversations
- HUD with objectives and status meters
- Vercel deployment configuration
