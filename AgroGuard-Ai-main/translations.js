// Translations object with English and Hindi support
const translations = {
    en: {
        // Navigation
        'nav.dashboard': 'Dashboard',
        'nav.upload': 'Upload Image',
        'nav.environment': 'Weather',
        'nav.visualization': '3D View',
        
        // Dashboard
        'dashboard.title': 'Farmer Dashboard',
        'dashboard.crop_selection': 'Select Your Crop',
        'dashboard.location': 'Field Location',
        'dashboard.location_placeholder': 'Enter your field location',
        'dashboard.map_select': 'Map Select',
        'dashboard.map_info': 'Click on the map to select your field location',
        'dashboard.risk_status': 'Disease Risk Status',
        'dashboard.upload_image': 'Upload Image',
        'dashboard.recommendations': 'Get Recommendations',
        'dashboard.recent_alerts': 'Recent Alerts',
        
        // Crops
        'crops.rice': 'Rice',
        'crops.wheat': 'Wheat',
        'crops.potato': 'Potato',
        'crops.tomato': 'Tomato',
        'crops.corn': 'Corn',
        'crops.cotton': 'Cotton',
        
        // Risk levels
        'risk.low': 'Low Risk',
        'risk.low_desc': 'Your crops are healthy',
        'risk.medium': 'Medium Risk',
        'risk.medium_desc': 'Monitor your crops closely',
        'risk.high': 'High Risk',
        'risk.high_desc': 'Immediate attention needed',
        
        // Alerts
        'alerts.humidity_high': 'High Humidity Alert',
        'alerts.humidity_desc': 'Ideal conditions for fungal diseases. Check plants regularly.',
        'alerts.temperature_high': 'High Temperature Alert',
        'alerts.temperature_desc': 'Heat stress may affect crop growth.',
        'alerts.rainfall_heavy': 'Heavy Rainfall Alert',
        'alerts.rainfall_desc': 'Excess water may cause root rot.',
        
        // Upload
        'upload.title': 'Upload Leaf Image',
        'upload.camera': 'Take Photo',
        'upload.gallery': 'Choose from Gallery',
        'upload.retake': 'Retake',
        'upload.analyze': 'Analyze',
        'upload.blur_check': 'Image Clarity',
        'upload.brightness_check': 'Brightness Level',
        'upload.leaf_check': 'Leaf Visibility',
        'upload.analysis_result': 'Analysis Result',
        'upload.disease_detected': 'Disease Detected',
        'upload.healthy_leaf': 'Healthy Leaf',
        'upload.confidence': 'Confidence',
        'upload.poor_quality': 'Poor image quality. Please retake the photo.',
        'upload.good_quality': 'Good image quality.',
        
        // Environment
        'environment.title': 'Environmental Conditions',
        'environment.temperature': 'Temperature',
        'environment.humidity': 'Humidity',
        'environment.rainfall': 'Rainfall',
        'environment.wind': 'Wind Speed',
        'environment.normal': 'Normal',
        'environment.high': 'High',
        'environment.moderate': 'Moderate',
        'environment.light': 'Light',
        'environment.manual_title': 'Manual Data Entry',
        'environment.manual_desc': 'For areas with poor connectivity, enter data manually',
        'environment.update': 'Update Data',
        'environment.risk_factors': 'Disease Risk Factors',
        'environment.humidity_factor': 'High Humidity - 75%',
        'environment.temp_factor': 'Temperature Stress - 45%',
        'environment.moisture_factor': 'Leaf Moisture - 30%',
        
        // Visualization
        'visualization.title': '3D Crop Visualization',
        'visualization.crop_type': 'Crop Type',
        'visualization.disease_level': 'Disease Level',
        'visualization.healthy': 'Healthy',
        'visualization.early_stage': 'Early Stage',
        'visualization.moderate': 'Moderate',
        'visualization.severe': 'Severe',
        'visualization.reset': 'Reset View',
        'visualization.rotate': '🔄 Rotate: Click & Drag',
        'visualization.zoom': '🔍 Zoom: Scroll',
        'visualization.explanation': 'AI Analysis Explanation',
        'visualization.heatmap_info': 'Heatmap overlay will show affected areas',
        'visualization.contributing_factors': 'Contributing Factors:',
        'visualization.factor_humidity': 'High humidity - 45%',
        'visualization.factor_color': 'Leaf color change - 35%',
        'visualization.factor_spots': 'Dark spots pattern - 20%',
        
        // Common
        'common.close': 'Close',
        'common.take_action': 'Take Action',
        'common.loading': 'Analyzing...',
        'common.error': 'Error',
        'common.success': 'Success',
        'common.warning': 'Warning',
        
        // Recommendations
        'recommendations.spray_title': 'Spray Recommendation',
        'recommendations.spray_desc': 'Apply fungicide spray in the evening',
        'recommendations.isolation_title': 'Isolation Advice',
        'recommendations.isolation_desc': 'Remove affected plants to prevent spread',
        'recommendations.monitoring_title': 'Monitoring',
        'recommendations.monitoring_desc': 'Check plants daily for new symptoms',
    },
    
    hi: {
        // Navigation
        'nav.dashboard': 'डैशबोर्ड',
        'nav.upload': 'तस्वीर अपलोड करें',
        'nav.environment': 'मौसम',
        'nav.visualization': '3D दृश्य',
        
        // Dashboard
        'dashboard.title': 'किसान डैशबोर्ड',
        'dashboard.crop_selection': 'अपनी फसल चुनें',
        'dashboard.location': 'खेत का स्थान',
        'dashboard.location_placeholder': 'अपने खेत का स्थान दर्ज करें',
        'dashboard.map_select': 'मानचित्र चुनें',
        'dashboard.map_info': 'अपने खेत का स्थान चुनने के लिए मानचित्र पर क्लिक करें',
        'dashboard.risk_status': 'बीमारी जोखिम स्थिति',
        'dashboard.upload_image': 'तस्वीर अपलोड करें',
        'dashboard.recommendations': 'सुझाव प्राप्त करें',
        'dashboard.recent_alerts': 'हाल की चेतावनी',
        
        // Crops
        'crops.rice': 'चावल',
        'crops.wheat': 'गेहूं',
        'crops.potato': 'आलू',
        'crops.tomato': 'टमाटर',
        'crops.corn': 'मक्का',
        'crops.cotton': 'कपास',
        
        // Risk levels
        'risk.low': 'कम जोखिम',
        'risk.low_desc': 'आपकी फसलें स्वस्थ हैं',
        'risk.medium': 'मध्यम जोखिम',
        'risk.medium_desc': 'अपनी फसलों की नियमित निगरानी करें',
        'risk.high': 'उच्च जोखिम',
        'risk.high_desc': 'तुरंत ध्यान देने की आवश्यकता',
        
        // Alerts
        'alerts.humidity_high': 'उच्च आर्द्रता चेतावनी',
        'alerts.humidity_desc': 'फंगल रोगों के लिए आदर्श स्थिति। नियमित रूप से पौधों की जांच करें।',
        'alerts.temperature_high': 'उच्च तापमान चेतावनी',
        'alerts.temperature_desc': 'गर्मी का तनाव फसल की वृद्धि को प्रभावित कर सकता है।',
        'alerts.rainfall_heavy': 'भारी बारिश चेतावनी',
        'alerts.rainfall_desc': 'अधिक पानी से जड़ सड़न हो सकती है।',
        
        // Upload
        'upload.title': 'पत्ती की तस्वीर अपलोड करें',
        'upload.camera': 'फोटो लें',
        'upload.gallery': 'गैलरी से चुनें',
        'upload.retake': 'फिर से लें',
        'upload.analyze': 'विश्लेषण करें',
        'upload.blur_check': 'तस्वीर की स्पष्टता',
        'upload.brightness_check': 'चमक का स्तर',
        'upload.leaf_check': 'पत्ती दिखाई',
        'upload.analysis_result': 'विश्लेषण परिणाम',
        'upload.disease_detected': 'बीमारी पाई गई',
        'upload.healthy_leaf': 'स्वस्थ पत्ती',
        'upload.confidence': 'विश्वास',
        'upload.poor_quality': 'खराब तस्वीर गुणवत्ता। कृपया फिर से फोटो लें।',
        'upload.good_quality': 'अच्छी तस्वीर गुणवत्ता।',
        
        // Environment
        'environment.title': 'पर्यावरणीय स्थितियां',
        'environment.temperature': 'तापमान',
        'environment.humidity': 'आर्द्रता',
        'environment.rainfall': 'बारिश',
        'environment.wind': 'हवा की गति',
        'environment.normal': 'सामान्य',
        'environment.high': 'उच्च',
        'environment.moderate': 'मध्यम',
        'environment.light': 'हल्का',
        'environment.manual_title': 'मैन्युअल डेटा प्रविष्टि',
        'environment.manual_desc': 'खराब कनेक्टिविटी वाले क्षेत्रों के लिए, मैन्युअल रूप से डेटा दर्ज करें',
        'environment.update': 'डेटा अपडेट करें',
        'environment.risk_factors': 'बीमारी जोखिम कारक',
        'environment.humidity_factor': 'उच्च आर्द्रता - 75%',
        'environment.temp_factor': 'तापमान तनाव - 45%',
        'environment.moisture_factor': 'पत्ती की नमी - 30%',
        
        // Visualization
        'visualization.title': '3D फसल दृश्य',
        'visualization.crop_type': 'फसल का प्रकार',
        'visualization.disease_level': 'बीमारी का स्तर',
        'visualization.healthy': 'स्वस्थ',
        'visualization.early_stage': 'प्रारंभिक अवस्था',
        'visualization.moderate': 'मध्यम',
        'visualization.severe': 'गंभीर',
        'visualization.reset': 'दृश्य रीसेट करें',
        'visualization.rotate': '🔄 घुमाएं: क्लिक और खींचें',
        'visualization.zoom': '🔍 ज़ूम: स्क्रॉल करें',
        'visualization.explanation': 'AI विश्लेषण स्पष्टीकरण',
        'visualization.heatmap_info': 'हीटमैप ओवरले प्रभावित क्षेत्रों को दिखाएगा',
        'visualization.contributing_factors': 'योगदान कारक:',
        'visualization.factor_humidity': 'उच्च आर्द्रता - 45%',
        'visualization.factor_color': 'पत्ती रंग परिवर्तन - 35%',
        'visualization.factor_spots': 'काले धब्बे पैटर्न - 20%',
        
        // Common
        'common.close': 'बंद करें',
        'common.take_action': 'कार्रवाई करें',
        'common.loading': 'विश्लेषण हो रहा है...',
        'common.error': 'त्रुटि',
        'common.success': 'सफलता',
        'common.warning': 'चेतावनी',
        
        // Recommendations
        'recommendations.spray_title': 'स्प्रे सिफारिश',
        'recommendations.spray_desc': 'शाम को फफूंदनाशी स्प्रे लगाएं',
        'recommendations.isolation_title': 'अलगाव सलाह',
        'recommendations.isolation_desc': 'फैलाव रोकने के लिए प्रभावित पौधों को हटा दें',
        'recommendations.monitoring_title': 'निगरानी',
        'recommendations.monitoring_desc': 'नए लक्षणों के लिए दैनिक पौधों की जांच करें',
    }
};

// Get current language from localStorage or default to English
let currentLanguage = localStorage.getItem('language') || 'en';

// Function to get translated text
function getTranslation(key) {
    const translation = translations[currentLanguage] && translations[currentLanguage][key];
    return translation || translations.en[key] || key;
}

// Function to update all translated elements
function updateTranslations() {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        element.textContent = getTranslation(key);
    });
    
    // Update placeholder texts
    const placeholderElements = document.querySelectorAll('[data-translate-placeholder]');
    placeholderElements.forEach(element => {
        const key = element.getAttribute('data-translate-placeholder');
        element.placeholder = getTranslation(key);
    });
}

// Function to toggle language
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'hi' : 'en';
    localStorage.setItem('language', currentLanguage);
    
    // Update language toggle button text
    const langText = document.getElementById('lang-text');
    langText.textContent = currentLanguage === 'en' ? 'हि' : 'En';
    
    // Update all translations
    updateTranslations();
    
    // Update document language attribute for screen readers
    document.documentElement.lang = currentLanguage;
    
    // Update text direction for Hindi (though Hindi is LTR, this is for future RTL languages)
    document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
}

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        translations,
        getTranslation,
        updateTranslations,
        toggleLanguage,
        currentLanguage
    };
}