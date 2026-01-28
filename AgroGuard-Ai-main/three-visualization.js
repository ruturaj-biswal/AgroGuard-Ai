// Three.js 3D Visualization Module
let scene, camera, renderer, controls;
let currentCropModel = null;
let currentDiseaseLevel = 'healthy';
let animationId = null;

// Disease colors for visualization
const diseaseColors = {
    healthy: 0x4CAF50,   // Green
    early: 0xFFEB3B,     // Yellow
    moderate: 0xFF9800,  // Orange
    severe: 0xF44336     // Red
};

// Initialize Three.js scene
function initThreeJS() {
    const canvas = document.getElementById('threeCanvas');
    if (!canvas || scene) return; // Already initialized or canvas not found
    
    // Scene setup
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0f8f0);
    
    // Camera setup
    camera = new THREE.PerspectiveCamera(
        75,
        canvas.clientWidth / canvas.clientHeight,
        0.1,
        1000
    );
    camera.position.set(0, 5, 10);
    
    // Renderer setup
    renderer = new THREE.WebGLRenderer({ 
        canvas: canvas,
        antialias: true,
        alpha: true
    });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    
    // Lighting setup
    setupLighting();
    
    // Controls setup (basic mouse controls)
    setupControls();
    
    // Create initial crop model
    createCropModel('rice');
    
    // Start animation loop
    animate();
    
    // Handle window resize
    window.addEventListener('resize', onWindowResize, false);
    
    console.log('Three.js initialized successfully');
}

// Setup lighting
function setupLighting() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);
    
    // Directional light (sun)
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 15, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.camera.near = 0.1;
    directionalLight.shadow.camera.far = 50;
    directionalLight.shadow.camera.left = -10;
    directionalLight.shadow.camera.right = 10;
    directionalLight.shadow.camera.top = 10;
    directionalLight.shadow.camera.bottom = -10;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);
    
    // Point light for additional illumination
    const pointLight = new THREE.PointLight(0xffffff, 0.5, 30);
    pointLight.position.set(-5, 10, 5);
    scene.add(pointLight);
    
    // Hemisphere light for natural ambient lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.4);
    hemiLight.position.set(0, 20, 0);
    scene.add(hemiLight);
}

// Setup mouse controls
function setupControls() {
    const canvas = document.getElementById('threeCanvas');
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    
    // Mouse event listeners
    canvas.addEventListener('mousedown', onMouseDown, false);
    canvas.addEventListener('mousemove', onMouseMove, false);
    canvas.addEventListener('mouseup', onMouseUp, false);
    canvas.addEventListener('wheel', onMouseWheel, false);
    
    // Touch event listeners for mobile
    canvas.addEventListener('touchstart', onTouchStart, false);
    canvas.addEventListener('touchmove', onTouchMove, false);
    canvas.addEventListener('touchend', onTouchEnd, false);
    
    function onMouseDown(event) {
        isDragging = true;
        previousMousePosition = {
            x: event.clientX,
            y: event.clientY
        };
    }
    
    function onMouseMove(event) {
        if (!isDragging) return;
        
        const deltaMove = {
            x: event.clientX - previousMousePosition.x,
            y: event.clientY - previousMousePosition.y
        };
        
        // Rotate camera around the scene
        const spherical = new THREE.Spherical();
        spherical.setFromVector3(camera.position);
        spherical.theta -= deltaMove.x * 0.01;
        spherical.phi += deltaMove.y * 0.01;
        spherical.phi = Math.max(0.1, Math.min(Math.PI - 0.1, spherical.phi));
        
        camera.position.setFromSpherical(spherical);
        camera.lookAt(0, 0, 0);
        
        previousMousePosition = {
            x: event.clientX,
            y: event.clientY
        };
    }
    
    function onMouseUp() {
        isDragging = false;
    }
    
    function onMouseWheel(event) {
        const scale = event.deltaY > 0 ? 1.1 : 0.9;
        camera.position.multiplyScalar(scale);
        
        // Clamp zoom limits
        const distance = camera.position.length();
        if (distance < 5) {
            camera.position.normalize().multiplyScalar(5);
        } else if (distance > 50) {
            camera.position.normalize().multiplyScalar(50);
        }
        
        event.preventDefault();
    }
    
    // Touch controls
    function onTouchStart(event) {
        if (event.touches.length === 1) {
            isDragging = true;
            previousMousePosition = {
                x: event.touches[0].clientX,
                y: event.touches[0].clientY
            };
        }
    }
    
    function onTouchMove(event) {
        if (!isDragging || event.touches.length !== 1) return;
        
        const deltaMove = {
            x: event.touches[0].clientX - previousMousePosition.x,
            y: event.touches[0].clientY - previousMousePosition.y
        };
        
        const spherical = new THREE.Spherical();
        spherical.setFromVector3(camera.position);
        spherical.theta -= deltaMove.x * 0.01;
        spherical.phi += deltaMove.y * 0.01;
        spherical.phi = Math.max(0.1, Math.min(Math.PI - 0.1, spherical.phi));
        
        camera.position.setFromSpherical(spherical);
        camera.lookAt(0, 0, 0);
        
        previousMousePosition = {
            x: event.touches[0].clientX,
            y: event.touches[0].clientY
        };
        
        event.preventDefault();
    }
    
    function onTouchEnd() {
        isDragging = false;
    }
}

// Create crop model based on type
function createCropModel(cropType) {
    // Remove existing crop model
    if (currentCropModel) {
        scene.remove(currentCropModel);
        currentCropModel = null;
    }
    
    const group = new THREE.Group();
    
    switch(cropType) {
        case 'rice':
            createRiceModel(group);
            break;
        case 'wheat':
            createWheatModel(group);
            break;
        case 'potato':
            createPotatoModel(group);
            break;
        case 'tomato':
            createTomatoModel(group);
            break;
        default:
            createGenericCropModel(group);
    }
    
    currentCropModel = group;
    scene.add(currentCropModel);
    
    // Apply current disease level
    updateDiseaseLevel(currentDiseaseLevel);
}

// Create rice plant model
function createRiceModel(group) {
    // Rice stem
    const stemGeometry = new THREE.CylinderGeometry(0.05, 0.08, 4, 8);
    const stemMaterial = new THREE.MeshPhongMaterial({ color: 0x228B22 });
    const stem = new THREE.Mesh(stemGeometry, stemMaterial);
    stem.position.y = 2;
    stem.castShadow = true;
    group.add(stem);
    
    // Rice grains (multiple small spheres)
    for (let i = 0; i < 20; i++) {
        const grainGeometry = new THREE.SphereGeometry(0.08, 6, 6);
        const grainMaterial = new THREE.MeshPhongMaterial({ color: 0xDAAA00 });
        const grain = new THREE.Mesh(grainGeometry, grainMaterial);
        
        const angle = (i / 20) * Math.PI * 2;
        grain.position.set(
            Math.cos(angle) * 0.3,
            3.5 + Math.sin(i * 0.5) * 0.2,
            Math.sin(angle) * 0.3
        );
        grain.castShadow = true;
        group.add(grain);
    }
    
    // Leaves
    createLeaves(group, 6, 2, 0.3);
}

// Create wheat plant model
function createWheatModel(group) {
    // Wheat stem
    const stemGeometry = new THREE.CylinderGeometry(0.06, 0.08, 5, 8);
    const stemMaterial = new THREE.MeshPhongMaterial({ color: 0xDAA520 });
    const stem = new THREE.Mesh(stemGeometry, stemMaterial);
    stem.position.y = 2.5;
    stem.castShadow = true;
    group.add(stem);
    
    // Wheat head
    const headGeometry = new THREE.CylinderGeometry(0.2, 0.15, 1, 8);
    const headMaterial = new THREE.MeshPhongMaterial({ color: 0xDAAA00 });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.y = 5.5;
    head.castShadow = true;
    group.add(head);
    
    // Leaves
    createLeaves(group, 4, 1.5, 0.2);
}

// Create potato plant model
function createPotatoModel(group) {
    // Main stem (shorter for potato)
    const stemGeometry = new THREE.CylinderGeometry(0.08, 0.1, 2, 8);
    const stemMaterial = new THREE.MeshPhongMaterial({ color: 0x228B22 });
    const stem = new THREE.Mesh(stemGeometry, stemMaterial);
    stem.position.y = 1;
    stem.castShadow = true;
    group.add(stem);
    
    // Potato leaves (broader)
    createPotatoLeaves(group);
    
    // Small flowers
    for (let i = 0; i < 3; i++) {
        const flowerGeometry = new THREE.SphereGeometry(0.1, 8, 8);
        const flowerMaterial = new THREE.MeshPhongMaterial({ color: 0xFFFFFF });
        const flower = new THREE.Mesh(flowerGeometry, flowerMaterial);
        flower.position.set(
            Math.random() * 0.6 - 0.3,
            2 + Math.random() * 0.5,
            Math.random() * 0.6 - 0.3
        );
        flower.castShadow = true;
        group.add(flower);
    }
}

// Create tomato plant model
function createTomatoModel(group) {
    // Tomato stem (vine-like)
    const stemGeometry = new THREE.CylinderGeometry(0.06, 0.08, 3, 8);
    const stemMaterial = new THREE.MeshPhongMaterial({ color: 0x228B22 });
    const stem = new THREE.Mesh(stemGeometry, stemMaterial);
    stem.position.y = 1.5;
    stem.castShadow = true;
    group.add(stem);
    
    // Tomato fruits
    for (let i = 0; i < 4; i++) {
        const tomatoGeometry = new THREE.SphereGeometry(0.2, 12, 12);
        const tomatoMaterial = new THREE.MeshPhongMaterial({ color: 0xFF4500 });
        const tomato = new THREE.Mesh(tomatoGeometry, tomatoMaterial);
        tomato.position.set(
            Math.cos(i * 1.5) * 0.4,
            1 + i * 0.3,
            Math.sin(i * 1.5) * 0.4
        );
        tomato.castShadow = true;
        group.add(tomato);
    }
    
    // Tomato leaves
    createLeaves(group, 8, 1.5, 0.4);
}

// Create generic crop model
function createGenericCropModel(group) {
    // Generic stem
    const stemGeometry = new THREE.CylinderGeometry(0.06, 0.08, 4, 8);
    const stemMaterial = new THREE.MeshPhongMaterial({ color: 0x228B22 });
    const stem = new THREE.Mesh(stemGeometry, stemMaterial);
    stem.position.y = 2;
    stem.castShadow = true;
    group.add(stem);
    
    // Generic leaves
    createLeaves(group, 6, 2, 0.3);
}

// Create leaves for plants
function createLeaves(group, count, height, spread) {
    for (let i = 0; i < count; i++) {
        const leafGeometry = new THREE.PlaneGeometry(0.5, 1.2);
        const leafMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x228B22,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.9
        });
        const leaf = new THREE.Mesh(leafGeometry, leafMaterial);
        
        const angle = (i / count) * Math.PI * 2;
        leaf.position.set(
            Math.cos(angle) * spread,
            height + Math.random() * 0.5,
            Math.sin(angle) * spread
        );
        
        leaf.rotation.y = angle;
        leaf.rotation.x = Math.random() * 0.2 - 0.1;
        leaf.castShadow = true;
        group.add(leaf);
    }
}

// Create potato-specific leaves (broader)
function createPotatoLeaves(group) {
    for (let i = 0; i < 8; i++) {
        const leafGeometry = new THREE.PlaneGeometry(0.8, 1.5);
        const leafMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x228B22,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.9
        });
        const leaf = new THREE.Mesh(leafGeometry, leafMaterial);
        
        const angle = (i / 8) * Math.PI * 2;
        leaf.position.set(
            Math.cos(angle) * 0.5,
            1 + Math.random() * 0.8,
            Math.sin(angle) * 0.5
        );
        
        leaf.rotation.y = angle;
        leaf.rotation.x = Math.random() * 0.3 - 0.15;
        leaf.castShadow = true;
        group.add(leaf);
    }
}

// Update crop model
function updateCropModel(cropType) {
    createCropModel(cropType);
}

// Update disease level visualization
function updateDiseaseLevel(diseaseLevel) {
    currentDiseaseLevel = diseaseLevel;
    
    if (!currentCropModel) return;
    
    const color = diseaseColors[diseaseLevel] || diseaseColors.healthy;
    
    // Update all leaf materials
    currentCropModel.traverse((child) => {
        if (child.isMesh && child.material) {
            // Check if it's a leaf (PlaneGeometry) or plant material
            if (child.geometry instanceof THREE.PlaneGeometry || 
                child.material.color) {
                
                // Create color transition animation
                animateColorTransition(child.material, color, diseaseLevel);
            }
        }
    });
    
    // Update factor visualization
    updateFactorVisualization(diseaseLevel);
}

// Animate color transition
function animateColorTransition(material, targetColor, diseaseLevel) {
    const currentColor = material.color.clone();
    const targetColorObj = new THREE.Color(targetColor);
    
    let progress = 0;
    const duration = 1000; // 1 second
    const startTime = Date.now();
    
    function animate() {
        const elapsed = Date.now() - startTime;
        progress = Math.min(elapsed / duration, 1);
        
        // Smooth transition
        material.color.copy(currentColor).lerp(targetColorObj, progress);
        
        // Add visual effects based on disease level
        switch(diseaseLevel) {
            case 'early':
                material.opacity = 0.95 - Math.sin(Date.now() * 0.002) * 0.05;
                break;
            case 'moderate':
                material.opacity = 0.9 - Math.sin(Date.now() * 0.003) * 0.1;
                break;
            case 'severe':
                material.opacity = 0.8 - Math.sin(Date.now() * 0.005) * 0.15;
                // Add slight red tint
                material.emissive.setHex(0x330000);
                break;
            default:
                material.opacity = 1.0;
                material.emissive.setHex(0x000000);
        }
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }
    
    animate();
}

// Update factor visualization
function updateFactorVisualization(diseaseLevel) {
    const factorList = document.getElementById('factorList');
    if (!factorList) return;
    
    const factors = {
        healthy: [
            { text: 'Normal humidity - 15%', value: 15 },
            { text: 'Optimal temperature - 10%', value: 10 },
            { text: 'Good leaf condition - 5%', value: 5 }
        ],
        early: [
            { text: 'Slightly high humidity - 35%', value: 35 },
            { text: 'Minor discoloration - 25%', value: 25 },
            { text: 'Early symptoms - 20%', value: 20 }
        ],
        moderate: [
            { text: 'High humidity - 55%', value: 55 },
            { text: 'Visible spots - 35%', value: 35 },
            { text: 'Tissue damage - 25%', value: 25 }
        ],
        severe: [
            { text: 'Critical humidity - 75%', value: 75 },
            { text: 'Severe discoloration - 65%', value: 65 },
            { text: 'Extensive damage - 45%', value: 45 }
        ]
    };
    
    const currentFactors = factors[diseaseLevel] || factors.healthy;
    
    factorList.innerHTML = '';
    currentFactors.forEach(factor => {
        const factorItem = document.createElement('div');
        factorItem.className = 'factor-item';
        factorItem.innerHTML = `
            <div class="factor-bar">
                <div class="factor-fill" style="width: 0%; transition: width 1s ease-out;"></div>
            </div>
            <span>${factor.text}</span>
        `;
        factorList.appendChild(factorItem);
        
        // Animate the bar fill
        setTimeout(() => {
            const fill = factorItem.querySelector('.factor-fill');
            if (fill) {
                fill.style.width = `${factor.value}%`;
            }
        }, 100);
    });
}

// Reset camera view
function resetThreeView() {
    if (!camera) return;
    
    // Animate camera back to default position
    const targetPosition = new THREE.Vector3(0, 5, 10);
    const startPosition = camera.position.clone();
    
    let progress = 0;
    const duration = 1000;
    const startTime = Date.now();
    
    function animate() {
        const elapsed = Date.now() - startTime;
        progress = Math.min(elapsed / duration, 1);
        
        camera.position.copy(startPosition).lerp(targetPosition, progress);
        camera.lookAt(0, 0, 0);
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }
    
    animate();
}

// Animation loop
function animate() {
    animationId = requestAnimationFrame(animate);
    
    // Gentle rotation for visual appeal
    if (currentCropModel) {
        currentCropModel.rotation.y += 0.002;
        
        // Subtle floating animation
        currentCropModel.position.y = Math.sin(Date.now() * 0.001) * 0.1;
    }
    
    // Update any ongoing animations
    updateEnvironmentalEffects();
    
    renderer.render(scene, camera);
}

// Environmental effects (wind simulation, etc.)
function updateEnvironmentalEffects() {
    if (!currentCropModel) return;
    
    const time = Date.now() * 0.001;
    
    // Simulate gentle wind effect on leaves
    currentCropModel.traverse((child) => {
        if (child.isMesh && child.geometry instanceof THREE.PlaneGeometry) {
            child.rotation.z = Math.sin(time + child.position.x * 2) * 0.05;
        }
    });
}

// Handle window resize
function onWindowResize() {
    const canvas = document.getElementById('threeCanvas');
    if (!canvas || !camera || !renderer) return;
    
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
}

// Cleanup Three.js when needed
function cleanupThreeJS() {
    if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }
    
    if (renderer) {
        renderer.dispose();
        renderer = null;
    }
    
    if (scene) {
        scene.clear();
        scene = null;
    }
    
    camera = null;
    currentCropModel = null;
    
    window.removeEventListener('resize', onWindowResize);
}

// Add heatmap overlay simulation
function createHeatmapOverlay(diseaseLevel) {
    const heatmapPreview = document.getElementById('heatmapPreview');
    if (!heatmapPreview) return;
    
    // Clear existing content
    heatmapPreview.innerHTML = '';
    
    if (diseaseLevel === 'healthy') {
        heatmapPreview.innerHTML = '<div class="heatmap-placeholder"><span>No disease detected</span></div>';
        return;
    }
    
    // Create simulated heatmap
    const heatmapCanvas = document.createElement('canvas');
    heatmapCanvas.width = 200;
    heatmapCanvas.height = 200;
    heatmapCanvas.style.width = '100%';
    heatmapCanvas.style.height = '100%';
    heatmapCanvas.style.borderRadius = '10px';
    
    const ctx = heatmapCanvas.getContext('2d');
    
    // Create gradient based on disease level
    const gradient = ctx.createRadialGradient(100, 100, 0, 100, 100, 100);
    
    switch(diseaseLevel) {
        case 'early':
            gradient.addColorStop(0, 'rgba(255, 235, 59, 0.8)'); // Yellow
            gradient.addColorStop(1, 'rgba(255, 235, 59, 0.2)');
            break;
        case 'moderate':
            gradient.addColorStop(0, 'rgba(255, 152, 0, 0.9)'); // Orange
            gradient.addColorStop(1, 'rgba(255, 152, 0, 0.3)');
            break;
        case 'severe':
            gradient.addColorStop(0, 'rgba(244, 67, 54, 0.95)'); // Red
            gradient.addColorStop(1, 'rgba(244, 67, 54, 0.4)');
            break;
    }
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 200, 200);
    
    // Add some random spots for disease pattern
    const spotCount = diseaseLevel === 'severe' ? 8 : diseaseLevel === 'moderate' ? 5 : 3;
    for (let i = 0; i < spotCount; i++) {
        const x = Math.random() * 200;
        const y = Math.random() * 200;
        const radius = Math.random() * 20 + 5;
        
        const spotGradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        spotGradient.addColorStop(0, 'rgba(139, 0, 0, 0.8)');
        spotGradient.addColorStop(1, 'rgba(139, 0, 0, 0)');
        
        ctx.fillStyle = spotGradient;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
    }
    
    heatmapPreview.appendChild(heatmapCanvas);
}

// Export functions for global access
window.threeVisualization = {
    initThreeJS,
    updateCropModel,
    updateDiseaseLevel,
    resetThreeView,
    cleanupThreeJS,
    createHeatmapOverlay
};

// Auto-initialize when DOM is ready and section becomes visible
document.addEventListener('DOMContentLoaded', function() {
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                const target = mutation.target;
                if (target.id === 'visualization' && target.classList.contains('active')) {
                    setTimeout(initThreeJS, 100);
                }
            }
        });
    });
    
    const visualizationSection = document.getElementById('visualization');
    if (visualizationSection) {
        observer.observe(visualizationSection, {
            attributes: true,
            attributeFilter: ['class']
        });
    }
});