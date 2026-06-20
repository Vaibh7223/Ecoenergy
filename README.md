# EcoEnergy Dashboard

A professional, production-ready SaaS dashboard for AI-powered smart energy optimization platform. Built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, and Recharts.

## 🚀 Quick Start

### Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the dashboard in development mode.

### Production Build
```bash
npm run build
npm start
```

### Additional Commands
```bash
npm run lint              # Run ESLint
npm run type-check       # Run TypeScript compiler
```

## ✨ Features

### 🎯 Core Pages (9 Total)
- **Dashboard** - Overview with KPI cards, energy charts, appliance monitoring, AI assistant, and recommendations
- **Energy Analytics** - Detailed consumption insights with monthly trends and forecasts
- **AI Assistant** - Conversational AI for personalized energy-saving recommendations
- **Bill Prediction** - AI-powered 5-month bill forecast with optimization suggestions
- **Appliance Monitor** - Real-time device status and energy consumption tracking
- **Carbon Tracker** - Environmental impact monitoring with tree offset tracking
- **Sustainability Score** - Comprehensive sustainability metrics and achievements
- **Smart Automation** - Create and manage energy-saving automation rules
- **Settings** - Account management, preferences, and security options

### 🎨 Design Elements
- Modern SaaS UI inspired by Apple, Stripe, and Linear
- Clean and minimalist design with glassmorphism effects
- Green sustainability theme (#22C55E primary)
- Fully responsive design (mobile, tablet, desktop)
- Smooth animations with Framer Motion
- Professional dark sidebar navigation
- Interactive data visualization with Recharts
- Lucide React icons throughout

### 📊 Data Visualization
- **Line Charts** - 30-day energy consumption with trends
- **Area Charts** - Bill predictions and forecasts
- **Bar Charts** - Monthly savings and comparisons
- **Pie Charts** - Energy distribution by category
- All charts are responsive and interactive with hover tooltips

### ⚡ UI Components
- **KPI Cards** - Key performance indicators with trend indicators
- **Energy Chart** - Interactive consumption line chart
- **Appliance Grid** - Device cards with status and health scores
- **AI Assistant** - Floating chat widget with messaging
- **Recommendations** - Smart suggestion cards
- **Progress Bars** - Animated progress indicators
- **Badge** - Status badges (success, warning, danger, info)
- **Button** - Reusable button component with variants
- **Card** - Glassmorphism card component

## 🛠️ Technology Stack

| Technology | Purpose |
|-----------|---------|
| Next.js 15 | React framework with App Router |
| React 19 | UI library |
| TypeScript | Type-safe development |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Smooth animations |
| Recharts | Interactive data visualization |
| Lucide React | Modern icon library |

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with sidebar & header
│   ├── page.tsx                # Dashboard home
│   ├── globals.css             # Global styles
│   ├── energy-analytics/       # Analytics page
│   ├── bill-prediction/        # Bill forecasting
│   ├── carbon-tracker/         # Carbon emissions
│   ├── sustainability/         # Sustainability metrics
│   ├── smart-automation/       # Automation rules
│   ├── ai-assistant/           # AI chat assistant
│   ├── appliance-monitor/      # Device monitoring
│   └── settings/               # User settings
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx         # Navigation sidebar
│   │   └── Header.tsx          # Top header bar
│   ├── dashboard/
│   │   ├── KPICard.tsx         # KPI card
│   │   ├── EnergyChart.tsx     # Energy chart
│   │   ├── ApplianceGrid.tsx   # Appliance cards
│   │   ├── AIAssistant.tsx     # Chat widget
│   │   └── Recommendations.tsx # Recommendations
│   └── ui/
│       ├── Button.tsx          # Button component
│       ├── Card.tsx            # Card component
│       ├── Badge.tsx           # Badge component
│       └── ProgressBar.tsx     # Progress bar
└── utils/
    └── cn.ts                   # Utility functions
```

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Green | #22C55E | Main brand color |
| Dark Green | #15803D | Text on light backgrounds |
| Light Green | #DCFCE7 | Light backgrounds |
| Background | #F8FAFC | Page background |
| Text Primary | #0F172A | Main text |
| Text Secondary | #64748B | Secondary text |
| Success | #10B981 | Success states |
| Warning | #F59E0B | Warning states |
| Danger | #EF4444 | Error states |

## 🚀 Features Breakdown

### Dashboard Home
- 4 KPI cards with real-time metrics and trends
- 30-day energy consumption chart
- 4-appliance monitoring grid
- AI assistant floating chat widget
- 3 smart recommendations cards

### Energy Analytics
- Monthly usage trend chart
- Monthly savings bar chart
- Key insights and patterns
- Peak hour analysis
- Daily average calculations

### Bill Prediction
- 5-month bill forecast
- AI-generated insights
- Savings recommendations
- Annual projection
- Comparison with/without recommendations

### Carbon Tracker
- CO₂ emissions tracking
- Monthly reduction metrics
- Tree offset calculations
- Appliance-wise emission breakdown
- Progress indicators

### Sustainability Score
- Overall score (0-100)
- 4 category scores with progress bars
- Score distribution pie chart
- Recent achievements/badges
- Tier system (Gold, Silver, etc.)

### Smart Automation
- 4 pre-configured automation rules
- Toggle switches for enable/disable
- Monthly savings display
- Create new automation interface
- Schedule-based rules

### Appliance Monitor
- Real-time status (Active/Idle/Warning)
- Current power consumption
- Health score indicators
- Last used timestamp
- Monthly consumption stats

### AI Assistant
- Multi-turn conversation support
- Suggested questions
- Frequently asked questions
- Real-time responses
- Context-aware recommendations

### Settings
- User profile management
- Notification preferences
- Display settings
- Security options
- Account management
- Help and support

## 🎬 Animations

- **Page Transitions** - Fade and slide animations
- **Component Entrance** - Staggered animations with delays
- **Hover Effects** - Scale and shadow effects
- **Toggle Switches** - Smooth transition animations
- **Progress Bars** - Animated fill with ease-out timing
- **Chart Rendering** - Smooth line and area animations

## 📱 Responsive Design

- **Mobile** - Single column layout, hamburger menu
- **Tablet** - 2-column grid, sidebar visible
- **Desktop** - 4-column grid, full sidebar

All breakpoints use Tailwind's responsive prefixes (sm, md, lg, xl).

## ♿ Accessibility

- Semantic HTML structure
- Keyboard navigation support
- Focus indicators on interactive elements
- ARIA labels where appropriate
- High contrast text colors
- Responsive touch targets

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📦 Dependencies

### Core
- react: ^19.0.0
- react-dom: ^19.0.0
- next: ^15.0.0

### Styling
- tailwindcss: ^3.4.0
- postcss: ^8.4.0
- autoprefixer: ^10.4.0

### UI & Animation
- framer-motion: ^10.16.0
- recharts: ^2.10.0
- lucide-react: ^0.294.0

### Utilities
- clsx: ^2.0.0
- class-variance-authority: ^0.7.0
- tailwind-merge: ^2.2.0
- react-hook-form: ^7.50.0

## 🔧 Development

### File Structure
- Components follow the feature-based folder structure
- Each page is a separate route
- Shared components in `components/` folder
- Utility functions in `utils/` folder

### Code Quality
- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting
- Next.js built-in optimization

### Performance
- Image optimization with Next.js
- Code splitting and lazy loading
- CSS Modules for scoped styling
- Efficient animations using Framer Motion
- Optimized Recharts rendering

## 🚀 Deployment

### Vercel (Recommended)
```bash
vercel deploy
```

### Docker
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Other Platforms
The app can be deployed to any platform supporting Node.js 18+.

## 📈 Future Enhancements

- [ ] Dark mode support
- [ ] Real-time data integration
- [ ] User authentication with OAuth
- [ ] Export reports as PDF
- [ ] Mobile app version
- [ ] Real-time notifications
- [ ] Advanced analytics dashboard
- [ ] Multi-user household management
- [ ] Weather-based recommendations
- [ ] Integration with smart home devices

## 📝 License

MIT License - see LICENSE file for details

## 🤝 Support

For support, issues, or feature requests, please create an issue in the repository or contact support@ecoenergy.com.

## 📞 Contact

- Email: team@ecoenergy.com
- Website: www.ecoenergy.com
- Documentation: docs.ecoenergy.com

---

**Made with ❤️ by EcoEnergy Team**

**Version:** 1.0.0  
**Last Updated:** June 19, 2026
