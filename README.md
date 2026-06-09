# 🚀 GitHub Profile Finder

A **beautiful, feature-rich GitHub profile discovery tool** built with React. Search for any GitHub user and explore their repositories, statistics, and activity with an elegant, responsive interface.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![React](https://img.shields.io/badge/React-18.2+-61dafb)

## ✨ Features

### 🔍 **Core Functionality**
- ⚡ Real-time GitHub user search
- 👤 Detailed user profile cards with avatar, bio, and links
- 📦 Display all public repositories with rich metadata
- 📊 User statistics (followers, following, repos, stars, forks)
- 🔗 Direct links to GitHub profile and external links
- 🌐 Location, company, website, and Twitter integration

### 🎯 **Advanced Features**
- **Search History** - Quick access to recent searches
- **Favorites System** - Save and bookmark favorite developers
- **Repository Sorting** - Sort by stars, forks, recent updates, or name
- **Language Filtering** - Filter repositories by programming language
- **Dark Mode** - Beautiful dark/light theme with system detection
- **Responsive Design** - Perfect on mobile, tablet, and desktop
- **Loading States** - Skeleton screens for smooth loading
- **Error Handling** - Graceful error messages and recovery

### 🎨 **UI/UX Enhancements**
- Gradient backgrounds and modern design
- Smooth animations and transitions
- Color-coded language badges
- Interactive cards with hover effects
- Local storage persistence for favorites and history
- Mobile-first responsive grid layouts
- Accessible search and navigation

### 📱 **Device Support**
- ✅ Mobile phones (320px+)
- ✅ Tablets (768px+)
- ✅ Desktops (1024px+)
- ✅ Large screens (1280px+)

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

```bash
# 1. Create project folder
mkdir github-finder
cd github-finder

# 2. Copy these files from outputs:
#    - GithubProfileFinder.jsx → src/
#    - gh-App.jsx → src/App.jsx
#    - gh-main.jsx → src/main.jsx
#    - gh-index.css → src/index.css
#    - gh-index.html → index.html
#    - gh-package.json → package.json
#    - gh-tailwind.config.js → tailwind.config.js
#    - gh-postcss.config.js → postcss.config.js
#    - gh-vite.config.js → vite.config.js

# 3. Install dependencies
npm install

# 4. Start development server
npm run dev
```

Opens automatically at `http://localhost:5173` 🎉

Open [https://github-profile-finder-teal-nu.vercel.app/](https://github-profile-finder-teal-nu.vercel.app/) in your browser.

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.2.0 | UI library |
| react-dom | ^18.2.0 | DOM rendering |
| lucide-react | ^0.294.0 | Icons |
| tailwindcss | ^3.3.6 | Styling |
| vite | ^5.0.8 | Build tool |

**Total bundle size:** ~100KB gzipped

## 🎯 How to Use

### 1. Search for a User
- Type a GitHub username in the search bar
- Press Enter or click the Search button
- Wait for results to load

### 2. View Profile Details
- See user avatar, name, and bio
- Check follower/following counts
- View total repositories and star counts
- Access location, company, website, Twitter info
- Click "View on GitHub" to go to their profile

### 3. Explore Repositories
- Scroll through user's repositories
- See stars, forks, and watchers for each repo
- View programming language with color badge
- See last update date
- Click repo to open on GitHub

### 4. Sort Repositories
- **Most Stars** ⭐ - Popular projects first
- **Most Forks** 🔀 - Most forked projects
- **Recently Updated** ⏰ - Latest changes
- **Name (A-Z)** 📝 - Alphabetical order

### 5. Filter by Language
- Select a specific programming language
- Shows only repos in that language
- Great for finding TypeScript vs JavaScript repos

### 6. Save Favorites
- Click the heart icon on any profile
- Access saved profiles from the Favorites dropdown
- Favorites persist across browser sessions

### 7. Search History
- Recent searches appear in history dropdown
- Quick access to users you've searched before
- Clear history anytime
- Auto-saves without manual action

## 🌓 Dark Mode

- Automatically detects system preference
- Toggle manually with sun/moon icon in navbar
- Beautiful dark colors for comfortable viewing
- Persists across sessions

## 📱 Responsive Breakpoints

| Device | Width | Layout |
|--------|-------|--------|
| Mobile | 320px | Single column, stacked |
| Tablet | 768px | 2 columns |
| Desktop | 1024px | 3 columns |
| Large | 1280px | Full width |

## 🛠️ Development

### Available Scripts

```bash
# Start dev server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Project Structure

```
github-finder/
├── src/
│   ├── GithubProfileFinder.jsx  ← Main component
│   ├── App.jsx                  ← App wrapper
│   ├── main.jsx                 ← Entry point
│   └── index.css                ← Styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Customization

### Change Colors

Edit `tailwind.config.js` or modify CSS in component:

```jsx
// Change primary color from blue to purple
className="bg-purple-600 hover:bg-purple-700"
```

### Modify Repository Display

In `GithubProfileFinder.jsx`, adjust the repos display:

```jsx
// Change number of repos shown
processedRepos.slice(0, 12)  // Change 12 to desired number
```

### Add More Stats

Add new stats to the profile header by extending the `stats` object:

```jsx
const stats = {
  totalRepos: user.public_repos,
  followers: user.followers,
  // Add more stats here
};
```

## 🔐 GitHub API

Uses the **free GitHub REST API**:
- No authentication required
- Rate limit: 60 requests/hour (unauthenticated)
- For higher limits: Use personal access token
- No sensitive data is collected

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Drag dist/ folder to netlify.com
```

### Deploy to GitHub Pages

```bash
npm run build
# Deploy dist/ folder
```

## 🐛 Troubleshooting

### API Rate Limit Exceeded
- **Issue:** "API rate limit exceeded"
- **Solution:** Use GitHub personal access token or wait 1 hour

### No Repositories Showing
- **Issue:** User has no public repos
- **Solution:** App correctly shows "No public repositories"

### Dark Mode Not Working
- **Issue:** Styles not applying
- **Solution:** Clear cache, refresh browser

### Mobile Layout Issues
- **Issue:** Text overlapping or not responsive
- **Solution:** Check browser zoom (should be 100%)

## 📚 Tech Stack

- ⚛️ **React 18** - Latest with hooks
- 🎨 **Tailwind CSS** - Utility-first styling
- ⚡ **Vite** - Next-gen build tool
- 📌 **Lucide Icons** - Beautiful icon set
- 🌐 **GitHub API** - Real user data

## 💡 Features Explained

### Search History
- Automatically saves searches
- Shows last 10 searches
- One-click to re-search
- Clear all anytime

### Favorites System
- Save unlimited profiles
- Persists in localStorage
- Easy access dropdown
- Quick re-search

### Repository Sorting
- **Stars** - Most popular first
- **Forks** - Most collaborative
- **Recent** - Latest projects
- **Name** - Alphabetical browse

### Language Filter
- Dynamically generated from repos
- Only shows available languages
- Instantly filters results
- Works with sorting

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [GitHub API](https://docs.github.com/en/rest)
- [Vite Guide](https://vitejs.dev)

## 🤝 Contributing

Feel free to:
- Add new features
- Improve design
- Fix bugs
- Optimize performance

## 📄 License

MIT License - Free to use and modify

## 🙏 Credits

Built with ❤️ using modern web technologies

**React ⚛️ | Tailwind 🎨 | Vite ⚡ | GitHub API 🚀**

---

## 🎉 What Makes This Special

✅ **Production Quality** - Real app, not a tutorial
✅ **Feature Rich** - Everything a dev would want
✅ **Beautiful Design** - Modern, polished UI
✅ **Fully Responsive** - Works on all devices
✅ **Dark Mode** - Comfortable for night coding
✅ **Fast** - Optimized performance
✅ **User Friendly** - Intuitive interface
✅ **No Backend Needed** - Works standalone
✅ **Easy to Deploy** - Deploy anywhere
✅ **Easy to Customize** - Change what you want

---

**Happy exploring! 🚀**

Questions? Check the troubleshooting section above or read the code!
