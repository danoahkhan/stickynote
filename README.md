# 📱 Sticky Notes Mobile

A beautiful, responsive mobile web app for managing your sticky notes on the go!

## ✨ Features

- 📝 Create, edit, and delete sticky notes
- 🎨 6 beautiful color themes (yellow, pink, blue, green, purple, orange)
- 📱 Fully responsive design optimized for mobile devices
- 💾 Local storage - your notes are saved automatically
- 🔄 Pull-to-refresh functionality
- 📦 PWA support - install as an app on your phone
- 🎯 Touch-friendly interface with smooth animations
- 🔍 Visual note preview in grid layout
- ⌨️ Keyboard shortcuts (ESC to close modals)

## 🚀 How to Use

### On Your Phone:

1. **Open in Browser**: Navigate to the app in your mobile browser
2. **Install as App**: 
   - **iOS Safari**: Tap the share button → "Add to Home Screen"
   - **Android Chrome**: Tap the menu → "Install app" or "Add to Home Screen"
3. **Create Notes**: Tap the "+" button to create a new note
4. **Edit Notes**: Tap any existing note to edit or delete it
5. **Choose Colors**: Select from 6 beautiful color themes when creating/editing

### Hosting Options:

#### Option 1: Simple Local Server (for testing)
```bash
# Navigate to the mobile folder
cd /Users/noah/sticky-notes-app/mobile

# Start a simple Python server
python3 -m http.server 8000

# Or use Node.js if you have it
npx serve .
```
Then visit `http://localhost:8000` on your phone (make sure your phone and computer are on the same WiFi network).

#### Option 2: Deploy to a Free Hosting Service

**Netlify (Recommended)**:
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the `mobile` folder
3. Get a free URL you can access from anywhere

**Vercel**:
1. Go to [vercel.com](https://vercel.com)
2. Import from a GitHub repo or upload the folder
3. Get a free URL

**GitHub Pages**:
1. Create a GitHub repository
2. Upload the mobile folder contents
3. Enable GitHub Pages in repository settings

## 📱 Progressive Web App (PWA)

This app is a PWA, which means:
- 📱 Install it like a native app on your phone
- ⚡ Works offline (notes are stored locally)
- 🔄 Automatic updates
- 🎨 Native app-like experience

## 🎨 Customization

You can easily customize:
- **Colors**: Edit the CSS color gradients in `styles.css`
- **Fonts**: Change the Google Fonts import in `index.html`
- **Layout**: Modify the grid layout and responsive breakpoints
- **Features**: Add new functionality in `app.js`

## 🔧 Development

The app uses vanilla JavaScript with no external dependencies for maximum performance and compatibility.

**File Structure**:
- `index.html` - Main HTML structure
- `styles.css` - All styling and responsive design
- `app.js` - Core functionality and interactions
- `manifest.json` - PWA configuration
- `sw.js` - Service worker for offline functionality

## 📊 Browser Support

- ✅ iOS Safari (12+)
- ✅ Android Chrome (70+)
- ✅ Samsung Internet
- ✅ Firefox Mobile
- ✅ Edge Mobile

## 💡 Tips

- **Long Press**: Use long press on notes for additional context (may add in future updates)
- **Pull to Refresh**: Pull down on the notes list to refresh
- **Keyboard Navigation**: Use ESC key to close modals quickly
- **Offline Use**: Once loaded, the app works completely offline

## 🔮 Future Enhancements

Potential features to add:
- 🔍 Search functionality
- 📤 Export/import notes
- 🔄 Sync with cloud storage
- 🏷️ Tags and categories
- 📅 Due dates and reminders
- 🎵 Sound effects
- 🌙 Dark mode

Enjoy your mobile sticky notes! 🎉