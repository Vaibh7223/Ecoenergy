# EcoEnergy Dashboard - Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install --legacy-peer-deps
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## 📋 What You'll See

### Dashboard Pages Available:
1. **Dashboard (/)** - Main overview with KPI cards and energy charts
2. **Energy Analytics (/energy-analytics)** - Detailed consumption analysis
3. **AI Assistant (/ai-assistant)** - Chat-based energy recommendations
4. **Bill Prediction (/bill-prediction)** - 5-month bill forecast
5. **Appliance Monitor (/appliance-monitor)** - Device status tracking
6. **Carbon Tracker (/carbon-tracker)** - CO₂ emission monitoring
7. **Sustainability (/sustainability)** - Sustainability score and achievements
8. **Smart Automation (/smart-automation)** - Energy automation rules
9. **Settings (/settings)** - User preferences and account

## 🎨 Design Features

✅ Modern SaaS UI with glassmorphism  
✅ Green sustainability theme  
✅ Fully responsive (mobile/tablet/desktop)  
✅ Smooth Framer Motion animations  
✅ Interactive Recharts visualizations  
✅ Dark sidebar navigation  
✅ Professional styling  

## 🛠️ Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Check TypeScript types |

## 📂 Key Folders

```
src/
├── app/              # All 9 pages and routes
├── components/       # Reusable UI components
│   ├── layout/      # Sidebar & Header
│   ├── dashboard/   # Dashboard-specific components
│   └── ui/          # Generic UI components
└── utils/           # Helper functions
```

## 🎯 Main Components

- **Sidebar.tsx** - Left navigation with 9 menu items
- **Header.tsx** - Top bar with search and notifications
- **KPICard.tsx** - Key performance indicator cards
- **EnergyChart.tsx** - Interactive energy consumption chart
- **ApplianceGrid.tsx** - Appliance monitoring cards
- **AIAssistant.tsx** - Floating AI chat widget
- **Recommendations.tsx** - Smart recommendation cards

## 💡 Tips

1. **Hot Reload** - The app automatically updates when you save files
2. **TypeScript** - Full type safety on all components
3. **Responsive** - Test on different screen sizes with browser DevTools
4. **Animations** - Hover over cards to see smooth animations
5. **Interactive Charts** - Hover over charts to see tooltips

## 🎨 Customization

### Change Theme Colors
Edit `tailwind.config.js` to modify the green color palette:
```js
colors: {
  green: {
    500: "#22C55E",  // Change primary green here
    700: "#15803D",  // Change dark green here
  }
}
```

### Add New Pages
1. Create a new folder in `src/app/`
2. Add a `page.tsx` file
3. It will automatically become a route

### Modify Data
All demo data is hardcoded in components. Search for `const` in component files to find data sources.

## 🚀 Production Build

```bash
npm run build
npm start
```

Visit `http://localhost:3000` to see the production build.

## 📱 Responsive Design

The dashboard is fully responsive:
- **Mobile** (< 640px) - Single column
- **Tablet** (640-1024px) - 2 columns
- **Desktop** (> 1024px) - 4 columns

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001  # Use port 3001 instead
```

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### TypeScript Errors
```bash
npm run type-check
```

## 📚 Documentation Files

- **README.md** - Full project documentation
- **QUICK_START.md** - This file
- **package.json** - Dependencies and scripts
- **tailwind.config.js** - Tailwind CSS configuration
- **tsconfig.json** - TypeScript configuration

## 🎉 You're All Set!

Your professional EcoEnergy Dashboard is ready to use. Start building amazing features!

For more information, check out:
- [Next.js Documentation](https://nextjs.org)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Recharts Documentation](https://recharts.org)

---

**Need Help?** Contact: team@ecoenergy.com
