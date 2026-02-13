# Double or Pass - Vault Edition

A premium gambling-style game built with Next.js 14, React, TypeScript, Tailwind CSS, and Framer Motion.

## 🎮 Game Rules

- Player enters a stake amount
- Choose from 5 vault boxes (1 contains a bomb, 4 are safe)
- Each safe vault increases your multiplier
- After each safe vault, choose to:
  - **Double**: Continue to next level with higher multiplier
  - **Collect**: Cash out and take your winnings

### Multiplier Structure
- Step 1: 1.4x
- Step 2: 2.0x
- Step 3: 3.0x
- Step 4: 5.0x
- Step 5: 10.0x (auto win)

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

### Deploy to Netlify

This project is configured for static export and ready to deploy to Netlify:

1. Push code to GitHub
2. Connect repository to Netlify
3. Build command: `npm run build`
4. Publish directory: `out`

Or deploy directly:

```bash
npm run build
netlify deploy --prod --dir=out
```

## 🎨 Features

- ✨ Premium dark casino aesthetic with gold accents
- 🎭 Smooth animations with Framer Motion
- 📱 Fully responsive design
- 🎰 3D vault box animations
- 💥 Explosion effects for bombs
- 🎊 Confetti animation on wins
- 🔔 Dynamic notifications
- 💰 Live balance tracking
- 🎵 Sound toggle (UI only)

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Fonts**: Playfair Display + Inter

## 📁 Project Structure

```
double-or-pass/
├── app/
│   ├── components/
│   │   ├── ActionButtons.tsx
│   │   ├── BalanceDisplay.tsx
│   │   ├── GameLayout.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── MultiplierDisplay.tsx
│   │   ├── Notification.tsx
│   │   ├── ResultModal.tsx
│   │   ├── SoundToggle.tsx
│   │   ├── VaultBox.tsx
│   │   └── VaultGrid.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── types.ts
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## 🎯 Game Logic

All game logic runs client-side with no backend required:

- Initial balance: $1000
- Bomb placement: Random using `Math.random()`
- Balance updates in real-time
- Progressive multiplier system
- Auto-win at 10x multiplier

## 🎨 Design Philosophy

Premium casino experience with:
- Dark theme (#0f172a background)
- Gold accent colors (#fbbf24)
- Neon glow effects
- 3D card designs
- Smooth transitions
- Cinematic animations

## 📝 License

This is a demo project for educational purposes only. No real money gambling.

## 🙏 Credits

Built with passion by the Anthropic Claude team.
