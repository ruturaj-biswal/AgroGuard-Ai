# FarmGuard - Explainable Multimodal Crop Disease Early Warning System

A farmer-friendly, mobile-first web application designed for rural farmers to detect and prevent crop diseases using AI-powered image analysis and environmental monitoring.

## 🌾 Features

### 1. Farmer Dashboard
- **Crop Selection**: Easy-to-use cards for Rice, Wheat, Potato, Tomato, Corn, and Cotton
- **Location Input**: Manual text input and interactive map-based field selection
- **Disease Risk Indicator**: Color-coded system (🟢 Low, 🟡 Medium, 🔴 High)
- **Multi-language Support**: English and Hindi translations

### 2. Leaf Image Upload & Analysis
- **Multiple Upload Options**: Camera capture and gallery selection
- **Image Quality Checks**: 
  - Blur detection
  - Brightness validation
  - Leaf visibility assessment
- **AI Disease Detection**: Simulated disease identification with confidence scores
- **Real-time Preview**: Instant image preview before analysis

### 3. Environmental Data Monitoring
- **Weather Cards**: Temperature, Humidity, Rainfall, Wind Speed
- **Manual Data Entry**: For offline/low-connectivity areas
- **Risk Factor Analysis**: Visual representation of disease-contributing factors
- **Status Indicators**: Color-coded environmental conditions

### 4. Explainable AI Visualization
- **Heatmap Overlays**: Visual disease affected area identification
- **Contributing Factors**: Percentage-based factor analysis
- **Simple Charts**: Lightweight, CSS-based visualizations

### 5. 3D Crop Visualization
- **Interactive 3D Models**: Three.js powered crop visualization
- **Disease Level Simulation**: Color changes based on disease severity
- **Smooth Controls**: Mouse/touch controls for rotation and zoom
- **Crop-specific Models**: Different 3D models for each crop type

### 6. Early Warning System
- **Alert Banners**: Prominent disease warnings
- **Actionable Recommendations**: 
  - Spray recommendations
  - Isolation advice
  - Monitoring guidelines
- **Notification System**: Toast notifications for important alerts

## 🚀 Technical Features

### Responsive Design
- **Mobile-first**: Optimized for smartphones and tablets
- **Progressive Web App**: PWA support with offline capabilities
- **Touch-friendly**: Large buttons and easy navigation

### Low-bandwidth Optimization
- **Lightweight Code**: Minimal external dependencies
- **Efficient Caching**: Service worker for offline functionality
- **Compressed Assets**: Optimized for rural internet connections

### Accessibility
- **Keyboard Navigation**: Full keyboard support with Alt+1-4 shortcuts
- **High Contrast**: Support for high contrast displays
- **Screen Reader**: Proper ARIA labels and semantic HTML
- **Reduced Motion**: Respects user motion preferences

### Bilingual Support
- **English/Hindi**: Complete translation system
- **Easy Language Toggle**: One-click language switching
- **Cultural Adaptation**: Farmer-friendly terminology

## 🛠️ File Structure

```
LBP/
├── index.html              # Main HTML structure
├── styles.css              # Complete CSS styling
├── script.js               # Main JavaScript functionality
├── three-visualization.js  # Three.js 3D visualization
├── translations.js         # Bilingual translation system
├── manifest.json          # PWA manifest
├── sw.js                  # Service worker for offline support
└── README.md              # This file
```

## 🔧 Setup & Usage

1. **Clone/Download** the project files to your web server
2. **Open** `index.html` in a modern web browser
3. **Allow camera access** when prompted for image upload functionality
4. **Navigate** using the top menu or keyboard shortcuts (Alt+1-4)

### Local Development
```bash
# Serve files using any HTTP server
python -m http.server 8000
# or
npx serve .
# or
php -S localhost:8000
```

### Browser Requirements
- **Modern browsers** with ES6 support
- **WebGL support** for 3D visualization
- **Camera access** for image upload (optional)

## 📱 Mobile Installation

1. Open the app in a mobile browser
2. Tap "Add to Home Screen" when prompted
3. The app will install as a native-like experience

## 🌐 Browser Support

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Recommended |
| Safari | ✅ Full | iOS/macOS |
| Firefox | ✅ Full | All platforms |
| Edge | ✅ Full | Modern versions |
| IE | ❌ No | Not supported |

## 🔍 Key Technologies

### Frontend
- **HTML5**: Semantic markup with accessibility
- **CSS3**: Modern layouts with Grid and Flexbox
- **Vanilla JavaScript**: No framework dependencies
- **Three.js**: 3D visualization library

### Features
- **PWA**: Progressive Web App capabilities
- **Service Worker**: Offline functionality
- **Responsive Design**: Mobile-first approach
- **WebGL**: Hardware-accelerated 3D graphics

## 🎯 Target Audience

- **Rural Farmers**: Primary users with varying tech literacy
- **Agricultural Extension Workers**: Secondary support users
- **Farm Cooperatives**: Community usage scenarios
- **Agricultural Students**: Educational applications

## 🔒 Privacy & Security

- **No Data Collection**: All processing happens locally
- **No External APIs**: Fully self-contained application
- **Offline Capability**: Works without internet connection
- **No User Tracking**: Privacy-first design

## 🌍 Localization

Currently supports:
- **English**: Primary language
- **Hindi**: Secondary language (हिंदी)

Easy to extend for additional languages by updating the `translations.js` file.

## 🚀 Performance

- **Fast Loading**: <2MB total size
- **Smooth Animations**: 60fps target
- **Low Memory**: Optimized for older devices
- **Battery Efficient**: Minimal background processing

## 🤝 Contributing

This is a demonstration project. For real-world deployment:

1. Integrate with actual AI/ML APIs
2. Add real weather data sources
3. Implement user authentication
4. Add crop disease database
5. Include more crop types and diseases

## 📄 License

This project is created for educational and demonstration purposes. Feel free to use and modify as needed.

## 🆘 Support

For technical issues or questions:
- Check browser console for error messages
- Ensure camera permissions are granted
- Verify JavaScript is enabled
- Test with a modern browser

---

**Made with 🌾 for farmers worldwide**