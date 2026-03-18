# Quick Start Guide

## ✨ Live Auction Terminal - Quick Launch

### Prerequisites
- Node.js 18+
- npm or yarn

### 🚀 Installation & Running

```bash
# 1. Extract the ZIP file
# 2. Navigate to the project directory
cd auction-terminal-nextjs-task

# 3. Install dependencies
npm install

# 4. Run development server
npm run dev

# 5. Open browser and navigate to:
# http://localhost:3000
```

### 📋 What You'll See

1. **Live Bid Feed** - Real-time bids updated 2-3 times per second
2. **Highest Bids** - Current highest bid for each of the 5 auction items
3. **Bid Form** - Submit your own bids with instant feedback
4. **Multi-Tab Sync** - Open in another tab and see bids sync automatically

### 🧪 Testing Features

**Test Optimistic UI:**
- Place a bid → See it appear immediately
- Wait 1 second → Bid either succeeds or fails (20% chance)

**Test Multi-Tab Sync:**
- Open http://localhost:3000 in 2 tabs
- Place bid in Tab A → Appears in Tab B instantly

**Test High-Frequency Updates:**
- Watch the live feed update smoothly without freezing
- Monitor 500ms throttle in footer

### 📦 Building for Production

```bash
npm run build
npm start
```

### 📚 Documentation

See **README.md** for comprehensive architecture and technical details.

---

**Status**: ✅ Ready to Run  
**Last Updated**: March 2026
