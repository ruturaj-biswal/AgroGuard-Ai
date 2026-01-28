// Global variables
let selectedCrop = null;
let selectedLocation = null;
let uploadedImage = null;
let currentRiskLevel = 'medium';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    updateTranslations();
    simulateEnvironmentalData();
});

// Initialize application
function initializeApp() {
    // Set initial language
    const langText = document.getElementById('lang-text');
    if (langText) {
        langText.textContent = currentLanguage === 'en' ? 'हि' : 'En';
    }
    
    // Show dashboard by default
    showSection('dashboard');
    
    // Simulate initial risk assessment
    updateRiskIndicator('medium');
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    setupNavigation();
    
    // Image upload
    setupImageUpload();
    
    // Environmental data
    setupEnvironmentalControls();
    
    // Responsive menu
    setupResponsiveMenu();
    
    // Keyboard navigation
    setupKeyboardNavigation();
}

// Navigation setup
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute('href').substring(1);
            showSection(targetSection);
            
            // Update active nav link
            navLinks.forEach(nl => nl.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Show specific section
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Special handling for 3D visualization section
        if (sectionId === 'visualization') {
            setTimeout(() => {
                if (typeof initThreeJS === 'function') {
                    initThreeJS();
                }
            }, 100);
        }
    }
}

// Crop selection
function selectCrop(cropType) {
    selectedCrop = cropType;
    
    // Update UI
    const cropCards = document.querySelectorAll('.crop-card');
    cropCards.forEach(card => {
        card.classList.remove('selected');
    });
    
    const selectedCard = document.querySelector(`[data-crop="${cropType}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    
    // Simulate risk assessment based on crop
    setTimeout(() => {
        assessCropRisk(cropType);
    }, 500);
    
    console.log(`Selected crop: ${cropType}`);
}

// Assess crop risk based on crop type and environmental conditions
function assessCropRisk(cropType) {
    const humidity = parseFloat(document.getElementById('humidity')?.textContent) || 75;
    const temperature = parseFloat(document.getElementById('temperature')?.textContent) || 28;
    
    let risk = 'low';
    let message = '';
    
    // Simple risk assessment logic
    if (cropType === 'rice' || cropType === 'potato') {
        if (humidity > 70) {
            risk = 'medium';
            message = getTranslation('alerts.humidity_desc');
        }
    } else if (cropType === 'tomato' || cropType === 'wheat') {
        if (temperature > 30) {
            risk = 'high';
            message = getTranslation('alerts.temperature_desc');
        }
    }
    
    if (humidity > 80 || temperature > 35) {
        risk = 'high';
    }
    
    updateRiskIndicator(risk, message);
}

// Update risk indicator
function updateRiskIndicator(riskLevel, message = '') {
    currentRiskLevel = riskLevel;
    const riskCard = document.getElementById('riskLevel');
    const riskIcon = riskCard?.querySelector('.risk-icon');
    const riskText = riskCard?.querySelector('.risk-text strong');
    const riskDesc = riskCard?.querySelector('.risk-text p');
    
    if (!riskCard) return;
    
    // Remove existing risk classes
    riskCard.classList.remove('risk-low', 'risk-medium', 'risk-high');
    
    // Add appropriate class and update content
    switch(riskLevel) {
        case 'low':
            riskCard.classList.add('risk-low');
            if (riskIcon) riskIcon.textContent = '🟢';
            if (riskText) riskText.textContent = getTranslation('risk.low');
            if (riskDesc) riskDesc.textContent = message || getTranslation('risk.low_desc');
            break;
        case 'medium':
            riskCard.classList.add('risk-medium');
            if (riskIcon) riskIcon.textContent = '🟡';
            if (riskText) riskText.textContent = getTranslation('risk.medium');
            if (riskDesc) riskDesc.textContent = message || getTranslation('risk.medium_desc');
            break;
        case 'high':
            riskCard.classList.add('risk-high');
            if (riskIcon) riskIcon.textContent = '🔴';
            if (riskText) riskText.textContent = getTranslation('risk.high');
            if (riskDesc) riskDesc.textContent = message || getTranslation('risk.high_desc');
            break;
    }
}

// Location selection
function showLocationPicker() {
    const mapPlaceholder = document.getElementById('mapPlaceholder');
    if (mapPlaceholder) {
        mapPlaceholder.style.display = mapPlaceholder.style.display === 'none' ? 'block' : 'none';
    }
}

function selectLocation(lat, lng, name) {
    selectedLocation = { lat, lng, name };
    const locationInput = document.getElementById('locationText');
    if (locationInput) {
        locationInput.value = name;
    }
    
    // Hide map
    const mapPlaceholder = document.getElementById('mapPlaceholder');
    if (mapPlaceholder) {
        mapPlaceholder.style.display = 'none';
    }
    
    console.log(`Selected location: ${name} (${lat}, ${lng})`);
}

// Image upload setup
function setupImageUpload() {
    const cameraBtn = document.getElementById('cameraBtn');
    const galleryBtn = document.getElementById('galleryBtn');
    const imageInput = document.getElementById('imageInput');
    const galleryInput = document.getElementById('galleryInput');
    
    if (cameraBtn) {
        cameraBtn.addEventListener('click', () => {
            imageInput?.click();
        });
    }
    
    if (galleryBtn) {
        galleryBtn.addEventListener('click', () => {
            galleryInput?.click();
        });
    }
    
    if (imageInput) {
        imageInput.addEventListener('change', handleImageUpload);
    }
    
    if (galleryInput) {
        galleryInput.addEventListener('change', handleImageUpload);
    }
}

// Handle image upload
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // Show loading
    showLoading(true);
    
    const reader = new FileReader();
    reader.onload = function(e) {
        uploadedImage = e.target.result;
        showImagePreview(e.target.result);
        
        // Perform quality checks
        setTimeout(() => {
            performQualityChecks(e.target.result);
            showLoading(false);
        }, 1000);
    };
    reader.readAsDataURL(file);
}

// Show image preview
function showImagePreview(imageSrc) {
    const uploadPreview = document.getElementById('uploadPreview');
    const previewImage = document.getElementById('previewImage');
    
    if (uploadPreview && previewImage) {
        previewImage.src = imageSrc;
        uploadPreview.style.display = 'block';
        
        // Scroll to preview
        uploadPreview.scrollIntoView({ behavior: 'smooth' });
    }
}

// Clear image preview
function clearPreview() {
    const uploadPreview = document.getElementById('uploadPreview');
    const qualityFeedback = document.getElementById('qualityFeedback');
    const analysisResult = document.getElementById('analysisResult');
    
    if (uploadPreview) uploadPreview.style.display = 'none';
    if (qualityFeedback) qualityFeedback.style.display = 'none';
    if (analysisResult) analysisResult.style.display = 'none';
    
    uploadedImage = null;
    
    // Clear file inputs
    const imageInput = document.getElementById('imageInput');
    const galleryInput = document.getElementById('galleryInput');
    if (imageInput) imageInput.value = '';
    if (galleryInput) galleryInput.value = '';
}

// Perform quality checks (simulated)
function performQualityChecks(imageSrc) {
    const qualityFeedback = document.getElementById('qualityFeedback');
    if (!qualityFeedback) return;
    
    qualityFeedback.style.display = 'block';
    
    // Simulate quality checks with random results
    const checks = [
        { id: 'blurCheck', pass: Math.random() > 0.3 },
        { id: 'brightnessCheck', pass: Math.random() > 0.2 },
        { id: 'leafCheck', pass: Math.random() > 0.1 }
    ];
    
    let overallQuality = true;
    
    checks.forEach(check => {
        const element = document.getElementById(check.id);
        const icon = element?.querySelector('.check-icon');
        
        if (element) {
            element.classList.remove('pass', 'fail');
            element.classList.add(check.pass ? 'pass' : 'fail');
            
            if (icon) {
                icon.textContent = check.pass ? '✓' : '✗';
            }
            
            if (!check.pass) overallQuality = false;
        }
    });
    
    // Show quality message
    setTimeout(() => {
        if (overallQuality) {
            showNotification(getTranslation('upload.good_quality'), 'success');
        } else {
            showNotification(getTranslation('upload.poor_quality'), 'warning');
        }
    }, 500);
}

// Analyze image (simulated AI analysis)
function analyzeImage() {
    if (!uploadedImage) return;
    
    showLoading(true);
    
    // Simulate AI analysis
    setTimeout(() => {
        const diseases = ['Leaf Blight', 'Powdery Mildew', 'Rust', 'Bacterial Spot', 'Healthy'];
        const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
        const confidence = Math.floor(Math.random() * 30) + 70; // 70-100%
        
        showAnalysisResult(randomDisease, confidence);
        
        // Update risk based on analysis
        if (randomDisease !== 'Healthy') {
            updateRiskIndicator('high', `${randomDisease} detected with ${confidence}% confidence`);
            showDiseaseAlert(randomDisease, confidence);
        } else {
            updateRiskIndicator('low', 'Healthy leaf detected');
        }
        
        showLoading(false);
    }, 2000);
}

// Show analysis result
function showAnalysisResult(disease, confidence) {
    const analysisResult = document.getElementById('analysisResult');
    const diseasePrediction = document.getElementById('diseasePrediction');
    const confidenceScore = document.getElementById('confidenceScore');
    
    if (!analysisResult) return;
    
    analysisResult.style.display = 'block';
    
    if (diseasePrediction) {
        const isHealthy = disease === 'Healthy';
        diseasePrediction.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 1rem;">
                ${isHealthy ? '✅' : '⚠️'}
            </div>
            <h3 style="color: ${isHealthy ? '#4CAF50' : '#F44336'};">
                ${isHealthy ? getTranslation('upload.healthy_leaf') : disease}
            </h3>
        `;
    }
    
    if (confidenceScore) {
        confidenceScore.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem;">
                <span><strong>${getTranslation('upload.confidence')}:</strong></span>
                <div style="flex: 1; height: 20px; background: #f0f0f0; border-radius: 10px; overflow: hidden;">
                    <div style="width: ${confidence}%; height: 100%; background: linear-gradient(90deg, #4CAF50, #45a049); transition: width 0.5s ease;"></div>
                </div>
                <span><strong>${confidence}%</strong></span>
            </div>
        `;
    }
    
    analysisResult.scrollIntoView({ behavior: 'smooth' });
}

// Show disease alert
function showDiseaseAlert(disease, confidence) {
    const alertTitle = `${disease} ${getTranslation('upload.disease_detected')}`;
    const alertBody = `
        <div style="text-align: center; margin-bottom: 2rem;">
            <div style="font-size: 4rem; margin-bottom: 1rem;">🚨</div>
            <p><strong>${getTranslation('upload.confidence')}: ${confidence}%</strong></p>
        </div>
        <h4>${getTranslation('recommendations.spray_title')}</h4>
        <p>${getTranslation('recommendations.spray_desc')}</p>
        <h4>${getTranslation('recommendations.isolation_title')}</h4>
        <p>${getTranslation('recommendations.isolation_desc')}</p>
        <h4>${getTranslation('recommendations.monitoring_title')}</h4>
        <p>${getTranslation('recommendations.monitoring_desc')}</p>
    `;
    
    showModal(alertTitle, alertBody);
}

// Environmental data simulation
function simulateEnvironmentalData() {
    // Simulate real-time environmental data updates
    setInterval(() => {
        updateEnvironmentalData();
    }, 30000); // Update every 30 seconds
    
    // Initial update
    updateEnvironmentalData();
}

function updateEnvironmentalData() {
    const data = {
        temperature: Math.floor(Math.random() * 15) + 20, // 20-35°C
        humidity: Math.floor(Math.random() * 40) + 50, // 50-90%
        rainfall: Math.floor(Math.random() * 20), // 0-20mm
        windSpeed: Math.floor(Math.random() * 15) + 5 // 5-20 km/h
    };
    
    // Update UI
    const tempElement = document.getElementById('temperature');
    const humidityElement = document.getElementById('humidity');
    const rainfallElement = document.getElementById('rainfall');
    const windElement = document.getElementById('windSpeed');
    
    if (tempElement) tempElement.textContent = `${data.temperature}°C`;
    if (humidityElement) humidityElement.textContent = `${data.humidity}%`;
    if (rainfallElement) rainfallElement.textContent = `${data.rainfall}mm`;
    if (windElement) windElement.textContent = `${data.windSpeed} km/h`;
    
    // Update status indicators
    updateEnvironmentalStatus(data);
    
    // Reassess crop risk if crop is selected
    if (selectedCrop) {
        assessCropRisk(selectedCrop);
    }
}

function updateEnvironmentalStatus(data) {
    const cards = document.querySelectorAll('.env-card');
    cards.forEach(card => {
        const status = card.querySelector('.env-status');
        const value = card.querySelector('.env-value').textContent;
        
        if (!status) return;
        
        // Reset classes
        status.classList.remove('status-normal', 'status-warning', 'status-danger');
        
        // Determine status based on value and type
        if (card.querySelector('h3').textContent.includes(getTranslation('environment.temperature'))) {
            if (data.temperature > 30) {
                status.classList.add('status-warning');
                status.textContent = getTranslation('environment.high');
            } else {
                status.classList.add('status-normal');
                status.textContent = getTranslation('environment.normal');
            }
        } else if (card.querySelector('h3').textContent.includes(getTranslation('environment.humidity'))) {
            if (data.humidity > 75) {
                status.classList.add('status-warning');
                status.textContent = getTranslation('environment.high');
            } else {
                status.classList.add('status-normal');
                status.textContent = getTranslation('environment.normal');
            }
        }
    });
}

// Environmental controls setup
function setupEnvironmentalControls() {
    // Manual data update functionality would go here
}

function updateManualData() {
    const manualTemp = document.getElementById('manualTemp')?.value;
    const manualHumidity = document.getElementById('manualHumidity')?.value;
    const manualRainfall = document.getElementById('manualRainfall')?.value;
    const manualWind = document.getElementById('manualWind')?.value;
    
    if (manualTemp) document.getElementById('temperature').textContent = `${manualTemp}°C`;
    if (manualHumidity) document.getElementById('humidity').textContent = `${manualHumidity}%`;
    if (manualRainfall) document.getElementById('rainfall').textContent = `${manualRainfall}mm`;
    if (manualWind) document.getElementById('windSpeed').textContent = `${manualWind} km/h`;
    
    showNotification(getTranslation('environment.update') + ' ' + getTranslation('common.success'), 'success');
    
    // Clear manual inputs
    const inputs = [manualTemp, manualHumidity, manualRainfall, manualWind];
    inputs.forEach(input => {
        if (input) input.value = '';
    });
}

// Utility functions
function showUploadSection() {
    showSection('upload');
    
    // Update navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    const uploadLink = document.querySelector('[href="#upload"]');
    if (uploadLink) uploadLink.classList.add('active');
}

function showRecommendations() {
    const recommendations = `
        <h4>${getTranslation('recommendations.monitoring_title')}</h4>
        <p>${getTranslation('recommendations.monitoring_desc')}</p>
        <h4>${getTranslation('recommendations.spray_title')}</h4>
        <p>${getTranslation('recommendations.spray_desc')}</p>
        <h4>${getTranslation('recommendations.isolation_title')}</h4>
        <p>${getTranslation('recommendations.isolation_desc')}</p>
    `;
    
    showModal(getTranslation('dashboard.recommendations'), recommendations);
}

// Modal functions
function showModal(title, body) {
    const modal = document.getElementById('alertModal');
    const alertTitle = document.getElementById('alertTitle');
    const alertBody = document.getElementById('alertBody');
    
    if (modal && alertTitle && alertBody) {
        alertTitle.textContent = title;
        alertBody.innerHTML = body;
        modal.style.display = 'block';
        
        // Add escape key listener
        const escapeListener = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escapeListener);
            }
        };
        document.addEventListener('keydown', escapeListener);
    }
}

function closeModal() {
    const modal = document.getElementById('alertModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function takeAction() {
    // Implementation depends on the specific alert type
    closeModal();
    showUploadSection();
}

// Loading spinner
function showLoading(show) {
    const loadingSpinner = document.getElementById('loadingSpinner');
    if (loadingSpinner) {
        loadingSpinner.style.display = show ? 'flex' : 'none';
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'warning' ? '#FF9800' : '#2196F3'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    notification.textContent = message;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
            document.head.removeChild(style);
        }, 300);
    }, 3000);
}

// Responsive menu setup
function setupResponsiveMenu() {
    // This would handle mobile menu toggle
}

function toggleMenu() {
    const nav = document.getElementById('mainNav');
    if (nav) {
        nav.classList.toggle('active');
    }
}

// Keyboard navigation setup
function setupKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Add keyboard shortcuts for better accessibility
        if (e.altKey) {
            switch(e.key) {
                case '1':
                    e.preventDefault();
                    showSection('dashboard');
                    break;
                case '2':
                    e.preventDefault();
                    showSection('upload');
                    break;
                case '3':
                    e.preventDefault();
                    showSection('environment');
                    break;
                case '4':
                    e.preventDefault();
                    showSection('visualization');
                    break;
            }
        }
    });
}

// Crop model change for 3D visualization
function changeCropModel() {
    const cropSelect = document.getElementById('cropSelect');
    if (cropSelect && typeof updateCropModel === 'function') {
        updateCropModel(cropSelect.value);
    }
}

// Disease visualization update
function updateDiseaseVisualization() {
    const diseaseSelect = document.getElementById('diseaseSelect');
    if (diseaseSelect && typeof updateDiseaseLevel === 'function') {
        updateDiseaseLevel(diseaseSelect.value);
    }
}

// Reset 3D view
function resetView() {
    if (typeof resetThreeView === 'function') {
        resetThreeView();
    }
}

// Service worker registration for PWA capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Export functions for use in other files
window.FarmGuard = {
    selectCrop,
    selectLocation,
    showLocationPicker,
    showUploadSection,
    showRecommendations,
    clearPreview,
    analyzeImage,
    updateManualData,
    changeCropModel,
    updateDiseaseVisualization,
    resetView,
    showModal,
    closeModal,
    takeAction,
    toggleMenu,
    showLoading,
    showNotification
};