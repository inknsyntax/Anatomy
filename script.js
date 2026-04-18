// Home page and navigation handler
document.addEventListener('DOMContentLoaded', () => {
    const homePage = document.getElementById('homePage');
    const resultsMain = document.getElementById('results');
    const logo = document.getElementById('logoHome');
    const exploreCTA = document.getElementById('exploreCTA');
    const scrollCTA = document.getElementById('scrollCTA');
    const searchInput = document.getElementById('searchInput');

    // Initialize particle animation
    initParticles();

    // Logo click - go to home
    if (logo) {
        logo.addEventListener('click', () => {
            goHome();
        });
    }

    // Explore button - scroll to search
    if (exploreCTA) {
        exploreCTA.addEventListener('click', () => {
            const searchContainer = document.querySelector('.search-container');
            searchContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => {
                searchInput.focus();
            }, 500);
        });
    }

    // Learn more button - scroll to gallery
    if (scrollCTA) {
        scrollCTA.addEventListener('click', () => {
            const gallery = document.getElementById('gallerySection');
            gallery.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    // Initialize gallery after DOM loads
    setTimeout(initializeGallery, 100);

    // Function to go home
    window.goHome = function() {
        if (homePage) homePage.classList.remove('hidden');
        if (resultsMain) resultsMain.classList.add('hidden');
        document.getElementById('content').classList.remove('active');
        document.getElementById('diagram').innerHTML = '';
    };

    // Show results
    window.showResults = function() {
        if (homePage) homePage.classList.add('hidden');
        if (resultsMain) resultsMain.classList.remove('hidden');
    };

    // Initialize home page
    goHome();

    // Override search to show results
    const originalSearch = window.performSearch;
    window.performSearch = function(query) {
        showResults();
        if (originalSearch) originalSearch(query);
    };

    // Particle canvas animation
    function initParticles() {
        const canvas = document.getElementById('particleCanvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const particleCount = 40;

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.5;
                this.speedY = (Math.random() - 0.5) * 0.5;
                this.opacity = Math.random() * 0.3 + 0.1;
                this.color = getComputedStyle(document.documentElement).getPropertyValue('--gold-primary').trim();
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x < 0) this.x = canvas.width;
                if (this.x > canvas.width) this.x = 0;
                if (this.y < 0) this.y = canvas.height;
                if (this.y > canvas.height) this.y = 0;

                this.opacity += (Math.random() - 0.5) * 0.01;
                this.opacity = Math.max(0.05, Math.min(0.4, this.opacity));
            }

            draw() {
                ctx.fillStyle = this.color + Math.round(this.opacity * 255).toString(16).padStart(2, '0');
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Create particles
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        // Animation loop
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let particle of particles) {
                particle.update();
                particle.draw();
            }

            // Draw connections between nearby particles
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 150) {
                        ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--gold-primary').trim() + '20';
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(animate);
        }

        animate();

        // Handle window resize
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }
});

// Initialize gallery with all objects
function initializeGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;

    const objects = Object.keys(data).sort();
    
    galleryGrid.innerHTML = objects.map(objectName => `
        <div class="gallery-item" onclick="galleryItemClicked('${objectName}')">
            <div class="gallery-item-content">
                <div class="gallery-item-icon">
                    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                        ${getGalleryIconSVG(objectName)}
                    </svg>
                </div>
                <div class="gallery-item-name">${objectName}</div>
            </div>
        </div>
    `).join('');
}

// Get unique icon SVG for each object
function getGalleryIconSVG(objectName) {
    const icons = {
        'apple': '<circle cx="50" cy="45" r="35" fill="currentColor" opacity="0.8"/><ellipse cx="50" cy="30" rx="8" ry="5" fill="currentColor" opacity="0.6"/><path d="M48 25 L52 20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
        'anchor': '<circle cx="50" cy="35" r="15" fill="none" stroke="currentColor" stroke-width="2"/><line x1="50" y1="50" x2="50" y2="75" stroke="currentColor" stroke-width="3"/><path d="M30 70 L70 70 L65 80 L35 80 Z" fill="currentColor" opacity="0.6"/>',
        'bicycle': '<circle cx="30" cy="60" r="18" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="70" cy="60" r="18" fill="none" stroke="currentColor" stroke-width="2"/><line x1="30" y1="60" x2="70" y2="60" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="55" r="5" fill="currentColor" opacity="0.7"/>',
        'camera': '<rect x="25" y="30" width="50" height="35" fill="none" stroke="currentColor" stroke-width="2" rx="3"/><circle cx="50" cy="47" r="12" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="47" r="7" fill="currentColor" opacity="0.5"/>',
        'clock': '<circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="50" r="3" fill="currentColor"/><line x1="50" y1="50" x2="50" y2="25" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="50" y1="50" x2="65" y2="50" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
        'door': '<rect x="25" y="20" width="40" height="55" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="60" cy="47" r="4" fill="currentColor"/><line x1="25" y1="75" x2="65" y2="75" stroke="currentColor" stroke-width="2"/>',
        'engine (car)': '<rect x="20" y="35" width="12" height="30" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="35" y="35" width="12" height="30" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="50" y="35" width="12" height="30" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="20" y1="65" x2="65" y2="65" stroke="currentColor" stroke-width="2"/>',
        'fan': '<circle cx="50" cy="50" r="32" fill="none" stroke="currentColor" stroke-width="2"/><path d="M50 50 L60 35 Q70 40 65 50 Q70 60 60 65 Q50 75 50 50" fill="currentColor" opacity="0.6"/><circle cx="50" cy="50" r="6" fill="currentColor"/>',
        'guitar': '<ellipse cx="50" cy="55" rx="20" ry="25" fill="none" stroke="currentColor" stroke-width="2"/><line x1="50" y1="30" x2="50" y2="70" stroke="currentColor" stroke-width="2.5"/><line x1="45" y1="70" x2="55" y2="70" stroke="currentColor" stroke-width="1.5"/><line x1="40" y1="35" x2="60" y2="35" stroke="currentColor" stroke-width="1" opacity="0.7"/>',
        'hammer': '<rect x="35" y="25" width="18" height="15" fill="currentColor" opacity="0.8"/><path d="M50 40 L48 70" stroke="currentColor" stroke-width="3"/><path d="M43 40 Q30 45 28 60" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>',
        'knife': '<path d="M50 20 L55 75 L50 70 L45 75 Z" fill="currentColor" opacity="0.7"/><line x1="47" y1="65" x2="53" y2="65" stroke="currentColor" stroke-width="1" opacity="0.5"/>',
        'lamp': '<ellipse cx="50" cy="30" rx="18" ry="12" fill="none" stroke="currentColor" stroke-width="2"/><path d="M35 42 L40 60 L60 60 L65 42 Z" fill="none" stroke="currentColor" stroke-width="2"/><line x1="50" y1="42" x2="50" y2="75" stroke="currentColor" stroke-width="2"/>',
        'microscope': '<circle cx="50" cy="35" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="50" cy="35" r="5" fill="none" stroke="currentColor" stroke-width="1"/><rect x="45" y="45" width="10" height="15" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="50" cy="70" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/>',
        'pencil': '<polygon points="50,20 55,70 50,75 45,70" fill="currentColor" opacity="0.7"/><rect x="45" y="65" width="10" height="8" fill="currentColor" opacity="0.5"/><circle cx="50" cy="80" r="3" fill="currentColor" opacity="0.4"/>',
        'screw': '<circle cx="50" cy="45" r="8" fill="none" stroke="currentColor" stroke-width="2"/><line x1="46" y1="42" x2="54" y2="48" stroke="currentColor" stroke-width="1.5"/><line x1="50" y1="55" x2="50" y2="75" stroke="currentColor" stroke-width="2"/><path d="M48 70 L52 70 L50 78 Z" fill="currentColor" opacity="0.6"/>',
        'shoe': '<path d="M30 50 Q40 40 60 40 Q70 45 65 60 Q55 70 35 68 Q28 65 30 50 Z" fill="none" stroke="currentColor" stroke-width="2"/><line x1="35" y1="55" x2="60" y2="55" stroke="currentColor" stroke-width="1" opacity="0.6"/>',
        'telescope': '<circle cx="30" cy="50" r="12" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="50" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="65" cy="50" r="4" fill="none" stroke="currentColor" stroke-width="1"/><line x1="42" y1="45" x2="58" y2="55" stroke="currentColor" stroke-width="1.5"/>',
        'umbrella': '<path d="M50 25 Q30 35 25 55" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M50 25 Q70 35 75 55" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><line x1="50" y1="55" x2="50" y2="75" stroke="currentColor" stroke-width="2"/><path d="M45 75 Q50 78 55 75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
        'watch': '<circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="50" r="26" fill="none" stroke="currentColor" stroke-width="1" opacity="0.5"/><line x1="50" y1="50" x2="50" y2="30" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="50" y1="50" x2="62" y2="50" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'
    };
    
    return icons[objectName] || '<circle cx="50" cy="50" r="30" fill="currentColor" opacity="0.5"/>';
}

// Handle gallery item click
window.galleryItemClicked = function(objectName) {
    showResults();
    displayObject(objectName, data[objectName]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Blueprint modal handler
document.addEventListener('DOMContentLoaded', () => {
    const blueprintModal = document.getElementById('blueprintModal');
    const blueprintClose = document.getElementById('blueprintClose');

    if (blueprintClose) {
        blueprintClose.addEventListener('click', () => {
            blueprintModal.classList.remove('active');
        });
    }

    if (blueprintModal && blueprintModal.querySelector('.blueprint-overlay')) {
        blueprintModal.querySelector('.blueprint-overlay').addEventListener('click', () => {
            blueprintModal.classList.remove('active');
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && blueprintModal && blueprintModal.classList.contains('active')) {
            blueprintModal.classList.remove('active');
        }
    });
});

// Blueprint templates for different parts
const blueprintTemplates = {
    // Generic blueprint generator
    createBlueprint: (partName, partInfo, objectName) => {
        const timestamp = new Date().toISOString().slice(0, 19);
        const id = `${objectName.toUpperCase()}-${partName.toUpperCase()}-${Math.random().toString(36).substr(2, 9)}`;
        
        const diagramSVG = `
            <svg class="blueprint-svg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:#0099ff;stop-opacity:0.3" />
                        <stop offset="100%" style="stop-color:#00ccff;stop-opacity:0.1" />
                    </linearGradient>
                </defs>
                
                <!-- Main structure -->
                <rect x="50" y="50" width="300" height="200" fill="url(#grad1)" stroke="#00ffff" stroke-width="2" stroke-dasharray="5,5"/>
                
                <!-- Dimensions -->
                <line x1="40" y1="50" x2="40" y2="250" stroke="#0099ff" stroke-width="1"/>
                <line x1="40" y1="50" x2="35" y2="50" stroke="#0099ff" stroke-width="1"/>
                <line x1="40" y1="250" x2="35" y2="250" stroke="#0099ff" stroke-width="1"/>
                <text x="15" y="155" font-size="12" fill="#0099ff" text-anchor="end">200mm</text>
                
                <line x1="50" y1="260" x2="350" y2="260" stroke="#0099ff" stroke-width="1"/>
                <line x1="50" y1="260" x2="50" y2="265" stroke="#0099ff" stroke-width="1"/>
                <line x1="350" y1="260" x2="350" y2="265" stroke="#0099ff" stroke-width="1"/>
                <text x="200" y="285" font-size="12" fill="#0099ff" text-anchor="middle">300mm</text>
                
                <!-- Detail circles -->
                <circle cx="100" cy="100" r="20" fill="none" stroke="#00ffff" stroke-width="1.5" stroke-dasharray="3,3"/>
                <text x="100" y="155" font-size="11" fill="#00ffff" text-anchor="middle">SECTION A</text>
                
                <circle cx="300" cy="180" r="20" fill="none" stroke="#00ffff" stroke-width="1.5" stroke-dasharray="3,3"/>
                <text x="300" y="235" font-size="11" fill="#00ffff" text-anchor="middle">SECTION B</text>
                
                <!-- Reference lines -->
                <line x1="120" y1="100" x2="150" y2="100" stroke="#0066cc" stroke-width="1"/>
                <line x1="320" y1="180" x2="350" y2="180" stroke="#0066cc" stroke-width="1"/>
            </svg>
        `;
        
        return `
            <div class="blueprint-title">
                TECHNICAL SPECIFICATION
                <br><span style="font-size: 16px; letter-spacing: 2px;">${partName.toUpperCase()}</span>
            </div>
            
            <div class="blueprint-callout">
                COMPONENT: ${objectName.toUpperCase()} | PART: ${partName.toUpperCase()} | ID: ${id}
            </div>
            
            <div class="blueprint-diagram">
                ${diagramSVG}
            </div>
            
            <div class="blueprint-specs">
                <div class="spec-item">
                    <div class="spec-label">Description</div>
                    <div class="spec-value">${partInfo}</div>
                </div>
                <div class="spec-item">
                    <div class="spec-label">Classification</div>
                    <div class="spec-value">STRUCTURAL | PRIMARY</div>
                </div>
                <div class="spec-item">
                    <div class="spec-label">Material</div>
                    <div class="spec-value">COMPOSITE BIOLOGICAL</div>
                </div>
                <div class="spec-item">
                    <div class="spec-label">Density</div>
                    <div class="spec-value">VARIABLE | OPTIMIZED</div>
                </div>
            </div>
            
            <div class="blueprint-line"></div>
            
            <div class="blueprint-callout">
                ⚠ CRITICAL ASSEMBLY POINT - Ensure proper integration with adjacent components. Cross-reference Section A & B for dimensional accuracy.
            </div>
            
            <div class="blueprint-specs">
                <div class="spec-item">
                    <div class="spec-label">Tensile Strength</div>
                    <div class="spec-value">CALCULATED LOAD: 8.5 MPa</div>
                </div>
                <div class="spec-item">
                    <div class="spec-label">Operating Range</div>
                    <div class="spec-value">MIN: -40°C | MAX: +60°C</div>
                </div>
                <div class="spec-item">
                    <div class="spec-label">Lifespan</div>
                    <div class="spec-value">BIOLOGICAL CYCLE DEPENDENT</div>
                </div>
                <div class="spec-item">
                    <div class="spec-label">Maintenance</div>
                    <div class="spec-value">PERIODIC RECOMMENDED</div>
                </div>
            </div>
            
            <div class="blueprint-line"></div>
            
            <div style="font-size: 12px; color: #0099ff; margin-top: 30px;">
                NOTES: This component is critical to the overall function and structural integrity. All modifications must be approved by the anatomical authority. For detailed assembly instructions, refer to related technical documents and cross-references.
                <br><br>
                SCALE: 1:1 | PROJECTION: ORTHOGRAPHIC | TOLERANCE: ±0.2mm
                <br>
                DRAWN: ANATOMY SYSTEM | VERIFIED: TECHNICAL ARCHIVE | APPROVED: 2026-04-18
            </div>
            
            <div class="blueprint-timestamp">
                FILE: ${id} | ISSUED: ${timestamp}
            </div>
        `;
    }
};

function showBlueprint(partName, partInfo, objectName) {
    const blueprintContent = document.getElementById('blueprintContent');
    blueprintContent.innerHTML = blueprintTemplates.createBlueprint(partName, partInfo, objectName);
    blueprintModal.classList.add('active');
}

const data = {
    "apple": {
        description: "A round fruit with seeds, typically red, green, or yellow.",
        howItWorks: "The apple is a fleshy fruit that develops from the flower's ovary after pollination. The skin protects the flesh, which stores sugars and nutrients.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="The outer protective layer that keeps the fruit fresh.">
                <circle cx="200" cy="150" r="80" fill="#DC143C" stroke="#8B0000" stroke-width="2" />
                <text x="200" y="155" text-anchor="middle" font-size="14" fill="white" font-weight="bold">Skin</text>
            </g>
            <g class="part" data-info="The sweet, edible inner part of the fruit.">
                <circle cx="200" cy="150" r="65" fill="#FFB6C1" stroke="#DC143C" stroke-width="1" />
                <text x="200" y="190" text-anchor="middle" font-size="12" fill="black">Flesh</text>
            </g>
            <g class="part" data-info="The central core containing seeds and tough fibers.">
                <ellipse cx="200" cy="150" rx="15" ry="35" fill="#8B6914" />
                <text x="200" y="150" text-anchor="middle" font-size="10" fill="white">Core</text>
            </g>
            <g class="part" data-info="The seeds inside the core that can grow into new apple trees.">
                <circle cx="195" cy="140" r="3" fill="black" />
                <circle cx="205" cy="140" r="3" fill="black" />
                <circle cx="195" cy="160" r="3" fill="black" />
                <circle cx="205" cy="160" r="3" fill="black" />
                <text x="200" y="175" text-anchor="middle" font-size="10" fill="black">Seeds</text>
            </g>
            <g class="part" data-info="The small stem at the top connecting the fruit to the branch.">
                <rect x="197" y="60" width="6" height="90" fill="#8B4513" />
                <text x="200" y="50" text-anchor="middle" font-size="10" fill="black">Stem</text>
            </g>
            <g class="part" data-info="The small leaf-like sepal remnant at the bottom.">
                <circle cx="200" cy="230" r="5" fill="#228B22" />
                <text x="200" y="250" text-anchor="middle" font-size="10" fill="black">Calyx</text>
            </g>
        </svg>`,
        parts: [
            { name: "Skin", info: "The outer protective layer that keeps the fruit fresh." },
            { name: "Flesh", info: "The sweet, edible inner part of the fruit." },
            { name: "Core", info: "The central core containing seeds and tough fibers." },
            { name: "Seeds", info: "The seeds inside the core that can grow into new apple trees." },
            { name: "Stem", info: "The small stem at the top connecting the fruit to the branch." },
            { name: "Calyx", info: "The small leaf-like sepal remnant at the bottom." }
        ]
    },
    "anchor": {
        description: "A heavy metal device used to hold a ship or boat in place.",
        howItWorks: "The anchor's weight and flukes dig into the sea bottom, creating resistance against the pull of currents or waves.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="The attachment point for the anchor rope or chain.">
                <circle cx="200" cy="30" r="12" fill="#555" stroke="#333" stroke-width="2" />
                <text x="200" y="35" text-anchor="middle" font-size="10" fill="white" font-weight="bold">Ring</text>
            </g>
            <g class="part" data-info="The long vertical section connecting flukes to the ring.">
                <line x1="200" y1="42" x2="200" y2="140" stroke="#555" stroke-width="8" />
                <text x="220" y="100" font-size="11" fill="black">Shank</text>
            </g>
            <g class="part" data-info="The horizontal crossbar that helps orient the flukes.">
                <rect x="150" y="125" width="100" height="8" fill="#555" />
                <text x="200" y="115" text-anchor="middle" font-size="11" fill="black">Stock</text>
            </g>
            <g class="part" data-info="The pointed arms that dig into the seabed.">
                <path d="M 150 138 L 100 240" stroke="#666" stroke-width="10" fill="none" stroke-linecap="round" />
                <path d="M 250 138 L 300 240" stroke="#666" stroke-width="10" fill="none" stroke-linecap="round" />
                <polygon points="100,240 95,235 105,245" fill="#555" />
                <polygon points="300,240 295,235 305,245" fill="#555" />
                <text x="125" y="200" font-size="11" fill="black">Flukes</text>
            </g>
            <path d="M 200 20 L 195 30 L 205 30" fill="#666" />
        </svg>`,
        parts: [
            { name: "Stock", info: "The horizontal crossbar that helps orient the flukes." },
            { name: "Flukes", info: "The pointed arms that dig into the seabed." },
            { name: "Shank", info: "The long vertical section connecting flukes to the ring." },
            { name: "Ring", info: "The attachment point for the anchor rope or chain." }
        ]
    },
    "bicycle": {
        description: "A human-powered vehicle with two wheels, pedals, and handlebars.",
        howItWorks: "Pedaling rotates the crank, which drives the chain connected to the rear wheel. Brakes grip the wheel rims to slow movement.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="Circular structures with spokes and tires for rolling.">
                <circle cx="100" cy="200" r="50" fill="none" stroke="#333" stroke-width="4" />
                <circle cx="100" cy="200" r="45" fill="none" stroke="#666" stroke-width="2" />
                <line x1="100" y1="150" x2="100" y2="250" stroke="#888" stroke-width="1" />
                <line x1="50" y1="200" x2="150" y2="200" stroke="#888" stroke-width="1" />
                <circle cx="300" cy="200" r="50" fill="none" stroke="#333" stroke-width="4" />
                <circle cx="300" cy="200" r="45" fill="none" stroke="#666" stroke-width="2" />
                <line x1="300" y1="150" x2="300" y2="250" stroke="#888" stroke-width="1" />
                <line x1="250" y1="200" x2="350" y2="200" stroke="#888" stroke-width="1" />
                <text x="100" y="205" text-anchor="middle" font-size="9" fill="black">Wheels</text>
            </g>
            <g class="part" data-info="The structural skeleton supporting all components.">
                <line x1="120" y1="160" x2="280" y2="160" stroke="#333" stroke-width="6" />
                <line x1="170" y1="160" x2="100" y2="200" stroke="#333" stroke-width="4" />
                <line x1="170" y1="160" x2="300" y2="200" stroke="#333" stroke-width="4" />
                <line x1="280" y1="160" x2="100" y2="200" stroke="#333" stroke-width="4" />
                <line x1="280" y1="160" x2="300" y2="200" stroke="#333" stroke-width="4" />
                <text x="190" y="175" font-size="10" fill="black">Frame</text>
            </g>
            <g class="part" data-info="The steering mechanism and grip handles.">
                <line x1="120" y1="160" x2="120" y2="100" stroke="#444" stroke-width="3" />
                <circle cx="120" cy="90" r="15" fill="none" stroke="#444" stroke-width="3" />
                <line x1="110" y1="90" x2="130" y2="90" stroke="#666" stroke-width="2" />
                <text x="150" y="95" font-size="10" fill="black">Handlebars</text>
            </g>
            <g class="part" data-info="Platforms where feet push to create motion.">
                <circle cx="170" cy="180" r="8" fill="#555" stroke="#333" stroke-width="1" />
                <circle cx="170" cy="190" r="6" fill="#666" />
                <text x="180" y="190" font-size="10" fill="black">Pedals</text>
            </g>
            <g class="part" data-info="Transfers pedaling power to the rear wheel.">
                <path d="M 180 190 Q 240 180 280 200" fill="none" stroke="#444" stroke-width="3" />
                <text x="220" y="165" font-size="10" fill="black">Chain</text>
            </g>
            <g class="part" data-info="Pads that grip wheels to stop the bicycle.">
                <line x1="90" y1="250" x2="110" y2="250" stroke="#C00" stroke-width="4" />
                <line x1="290" y1="250" x2="310" y2="250" stroke="#C00" stroke-width="4" />
                <text x="200" y="270" text-anchor="middle" font-size="10" fill="black">Brakes</text>
            </g>
        </svg>`,
        parts: [
            { name: "Frame", info: "The structural skeleton supporting all components." },
            { name: "Wheels", info: "Circular structures with spokes and tires for rolling." },
            { name: "Pedals", info: "Platforms where feet push to create motion." },
            { name: "Chain", info: "Transfers pedaling power to the rear wheel." },
            { name: "Handlebars", info: "The steering mechanism and grip handles." },
            { name: "Brakes", info: "Pads that grip wheels to stop the bicycle." }
        ]
    },
    "camera": {
        description: "A device that captures light to create images or videos.",
        howItWorks: "Light enters through the lens and is focused onto a sensor or film, capturing an image of the scene.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="Focuses light onto the sensor or film.">
                <circle cx="120" cy="150" r="35" fill="none" stroke="#444" stroke-width="6" />
                <circle cx="120" cy="150" r="28" fill="none" stroke="#666" stroke-width="2" />
                <circle cx="120" cy="150" r="20" fill="#0A5" opacity="0.3" />
                <text x="120" y="155" text-anchor="middle" font-size="10" fill="black">Lens</text>
            </g>
            <g class="part" data-info="The main body housing all camera electronics.">
                <rect x="150" y="100" width="140" height="100" fill="#333" stroke="#111" stroke-width="2" rx="5" />
                <text x="220" y="155" text-anchor="middle" font-size="10" fill="white">Body</text>
            </g>
            <g class="part" data-info="Shows what the lens is seeing before capture.">
                <rect x="160" y="110" width="40" height="30" fill="#88F" stroke="#333" stroke-width="1" />
                <text x="180" y="155" text-anchor="middle" font-size="8" fill="black">Viewfinder</text>
            </g>
            <g class="part" data-info="Opens and closes to control exposure time.">
                <circle cx="220" cy="130" r="8" fill="#555" stroke="#333" stroke-width="1" />
                <circle cx="220" cy="130" r="5" fill="#666" />
                <text x="235" y="135" font-size="9" fill="black">Shutter</text>
            </g>
            <g class="part" data-info="Adjustable opening that controls how much light enters.">
                <polygon points="250,120 250,140 270,130" fill="#777" />
                <text x="275" y="135" font-size="9" fill="black">Aperture</text>
            </g>
            <g class="part" data-info="Captures light and converts it to digital data.">
                <rect x="160" y="150" width="30" height="35" fill="#AAA" stroke="#333" stroke-width="1" />
                <text x="175" y="200" text-anchor="middle" font-size="8" fill="black">Sensor</text>
            </g>
            <g class="part" data-info="Reflects light for optical viewfinder.">
                <rect x="200" y="150" width="25" height="35" fill="#AAA" stroke="#333" stroke-width="1" opacity="0.7" />
                <text x="212" y="200" text-anchor="middle" font-size="8" fill="black">Mirror</text>
            </g>
        </svg>`,
        parts: [
            { name: "Lens", info: "Focuses light onto the sensor or film." },
            { name: "Shutter", info: "Opens and closes to control exposure time." },
            { name: "Aperture", info: "Adjustable opening that controls how much light enters." },
            { name: "Sensor", info: "Captures light and converts it to digital data (digital cameras)." },
            { name: "Mirror", info: "Reflects light for optical viewfinder (DSLR cameras)." },
            { name: "Viewfinder", info: "Shows what the lens is seeing before capture." }
        ]
    },
    "clock": {
        description: "A device that measures and displays time.",
        howItWorks: "Mechanical or electronic mechanisms count regular intervals, moving hands or displaying digits to show hours, minutes, and seconds.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="The dial showing hours and minutes.">
                <circle cx="200" cy="150" r="80" fill="white" stroke="#333" stroke-width="3" />
                <circle cx="200" cy="150" r="75" fill="none" stroke="#666" stroke-width="1" />
                <text x="200" y="75" text-anchor="middle" font-size="12" fill="black">12</text>
                <text x="265" y="155" text-anchor="middle" font-size="12" fill="black">3</text>
                <text x="200" y="235" text-anchor="middle" font-size="12" fill="black">6</text>
                <text x="135" y="155" text-anchor="middle" font-size="12" fill="black">9</text>
                <line x1="200" y1="80" x2="200" y2="90" stroke="#333" stroke-width="2" />
                <line x1="265" y1="150" x2="255" y2="150" stroke="#333" stroke-width="2" />
                <line x1="200" y1="220" x2="200" y2="230" stroke="#333" stroke-width="2" />
                <line x1="135" y1="150" x2="145" y2="150" stroke="#333" stroke-width="2" />
                <text x="200" y="165" text-anchor="middle" font-size="9" fill="black">Face</text>
            </g>
            <g class="part" data-info="Points to the current hour.">
                <line x1="200" y1="150" x2="200" y2="110" stroke="#333" stroke-width="6" stroke-linecap="round" />
                <text x="215" y="125" font-size="9" fill="black">Hour</text>
            </g>
            <g class="part" data-info="Points to the current minute.">
                <line x1="200" y1="150" x2="235" y2="105" stroke="#555" stroke-width="4" stroke-linecap="round" />
                <text x="240" y="100" font-size="9" fill="black">Minute</text>
            </g>
            <g class="part" data-info="Points to the current second.">
                <line x1="200" y1="150" x2="200" y2="85" stroke="#C00" stroke-width="2" stroke-linecap="round" />
                <circle cx="200" cy="150" r="3" fill="#C00" />
                <text x="210" y="85" font-size="8" fill="black">Second</text>
            </g>
            <g class="part" data-info="Gears or electronics that keep time.">
                <circle cx="200" cy="150" r="10" fill="#888" stroke="#333" stroke-width="1" />
                <text x="200" y="155" text-anchor="middle" font-size="8" fill="white">⚙</text>
                <text x="220" y="170" font-size="9" fill="black">Mechanism</text>
            </g>
            <g class="part" data-info="Battery or spring that powers the clock.">
                <rect x="265" y="210" width="20" height="40" fill="#0A0" stroke="#333" stroke-width="1" />
                <rect x="268" y="205" width="14" height="5" fill="#0C0" />
                <text x="275" y="250" text-anchor="middle" font-size="9" fill="black">Battery</text>
            </g>
        </svg>`,
        parts: [
            { name: "Face", info: "The dial showing hours and minutes." },
            { name: "Hour Hand", info: "Points to the current hour." },
            { name: "Minute Hand", info: "Points to the current minute." },
            { name: "Second Hand", info: "Points to the current second." },
            { name: "Mechanism", info: "Gears or electronics that keep time." },
            { name: "Power Source", info: "Battery or spring that powers the clock." }
        ]
    },
    "door": {
        description: "A movable barrier that allows or prevents entry to a space.",
        howItWorks: "The door swings on hinges, rotating to open and close. A knob or handle, along with a latch, controls entry.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="The fixed structure surrounding the door.">
                <rect x="50" y="40" width="300" height="220" fill="none" stroke="#8B4513" stroke-width="8" />
                <text x="65" y="275" font-size="9" fill="black">Frame</text>
            </g>
            <g class="part" data-info="The main flat surface that moves.">
                <rect x="70" y="60" width="120" height="180" fill="#D2B48C" stroke="#8B6914" stroke-width="2" />
                <text x="130" y="160" text-anchor="middle" font-size="10" fill="black">Panel</text>
            </g>
            <g class="part" data-info="Pivot points allowing the door to swing.">
                <circle cx="70" cy="80" r="5" fill="#555" stroke="#333" stroke-width="1" />
                <circle cx="70" cy="160" r="5" fill="#555" stroke="#333" stroke-width="1" />
                <circle cx="70" cy="220" r="5" fill="#555" stroke="#333" stroke-width="1" />
                <text x="50" y="150" font-size="9" fill="black">Hinges</text>
            </g>
            <g class="part" data-info="The handle for opening and closing.">
                <circle cx="160" cy="150" r="8" fill="#FFD700" stroke="#D4AF37" stroke-width="1" />
                <text x="175" y="155" font-size="9" fill="black">Knob</text>
            </g>
            <g class="part" data-info="The mechanism that holds the door closed.">
                <rect x="158" y="148" width="12" height="4" fill="#888" stroke="#333" stroke-width="1" />
                <text x="180" y="170" font-size="9" fill="black">Latch</text>
            </g>
            <g class="part" data-info="The bottom edge where the door seals.">
                <rect x="70" y="238" width="120" height="4" fill="#666" stroke="#333" stroke-width="1" />
                <text x="130" y="260" text-anchor="middle" font-size="9" fill="black">Threshold</text>
            </g>
        </svg>`,
        parts: [
            { name: "Door Panel", info: "The main flat surface that moves." },
            { name: "Hinges", info: "Pivot points allowing the door to swing." },
            { name: "Doorknob", info: "The handle for opening and closing." },
            { name: "Latch", info: "The mechanism that holds the door closed." },
            { name: "Frame", info: "The fixed structure surrounding the door." },
            { name: "Threshold", info: "The bottom edge where the door seals." }
        ]
    },
    "engine (car)": {
        description: "The power unit of a car that converts fuel into motion.",
        howItWorks: "Fuel combusts in cylinders, creating pistons that turn the crankshaft. The four-stroke cycle: Intake → Compression → Power → Exhaust.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="The chamber where combustion occurs.">
                <rect x="80" y="60" width="40" height="80" fill="#888" stroke="#333" stroke-width="2" />
                <rect x="135" y="60" width="40" height="80" fill="#888" stroke="#333" stroke-width="2" />
                <rect x="190" y="60" width="40" height="80" fill="#888" stroke="#333" stroke-width="2" />
                <rect x="245" y="60" width="40" height="80" fill="#888" stroke="#333" stroke-width="2" />
                <text x="200" y="45" text-anchor="middle" font-size="10" fill="black">Cylinders</text>
            </g>
            <g class="part" data-info="Moves up and down in the cylinder to create power.">
                <rect x="85" y="80" width="30" height="50" fill="#666" stroke="#333" stroke-width="1" />
                <rect x="140" y="80" width="30" height="50" fill="#666" stroke="#333" stroke-width="1" />
                <rect x="195" y="80" width="30" height="50" fill="#666" stroke="#333" stroke-width="1" />
                <rect x="250" y="80" width="30" height="50" fill="#666" stroke="#333" stroke-width="1" />
                <text x="200" y="155" text-anchor="middle" font-size="9" fill="black">Pistons</text>
            </g>
            <g class="part" data-info="Converts linear motion to rotational motion.">
                <line x1="100" y1="135" x2="280" y2="135" stroke="#555" stroke-width="8" />
                <circle cx="100" cy="135" r="6" fill="#444" />
                <circle cx="155" cy="135" r="6" fill="#444" />
                <circle cx="210" cy="135" r="6" fill="#444" />
                <circle cx="265" cy="135" r="6" fill="#444" />
                <text x="190" y="160" font-size="9" fill="black">Crankshaft</text>
            </g>
            <g class="part" data-info="Ignites the fuel-air mixture.">
                <circle cx="100" cy="50" r="5" fill="#FFD700" stroke="#FF6600" stroke-width="1" />
                <circle cx="155" cy="50" r="5" fill="#FFD700" stroke="#FF6600" stroke-width="1" />
                <circle cx="210" cy="50" r="5" fill="#FFD700" stroke="#FF6600" stroke-width="1" />
                <circle cx="265" cy="50" r="5" fill="#FFD700" stroke="#FF6600" stroke-width="1" />
                <text x="200" y="180" text-anchor="middle" font-size="9" fill="black">Spark Plugs</text>
            </g>
            <g class="part" data-info="Controls intake and exhaust flow.">
                <rect x="95" y="155" width="8" height="15" fill="#555" stroke="#333" stroke-width="1" />
                <rect x="150" y="155" width="8" height="15" fill="#555" stroke="#333" stroke-width="1" />
                <rect x="205" y="155" width="8" height="15" fill="#555" stroke="#333" stroke-width="1" />
                <rect x="260" y="155" width="8" height="15" fill="#555" stroke="#333" stroke-width="1" />
                <text x="200" y="200" text-anchor="middle" font-size="9" fill="black">Valves</text>
            </g>
        </svg>`,
        parts: [
            { name: "Piston", info: "Moves up and down in the cylinder to create power." },
            { name: "Crankshaft", info: "Converts linear motion to rotational motion." },
            { name: "Cylinder", info: "The chamber where combustion occurs." },
            { name: "Spark Plug", info: "Ignites the fuel-air mixture." },
            { name: "Valve", info: "Controls intake and exhaust flow." }
        ]
    },
    "fan": {
        description: "A device that circulates air by rotating blades.",
        howItWorks: "Electric motor spins blades at high speed, pushing air forward or pulling it through, creating air circulation.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="Protective shell around the blades.">
                <circle cx="200" cy="150" r="90" fill="none" stroke="#333" stroke-width="4" />
                <circle cx="200" cy="150" r="85" fill="none" stroke="#666" stroke-width="1" />
                <text x="200" y="155" text-anchor="middle" font-size="9" fill="black">Housing</text>
            </g>
            <g class="part" data-info="Rotating surfaces that push air.">
                <ellipse cx="200" cy="100" rx="15" ry="40" fill="#0A5" stroke="#333" stroke-width="2" opacity="0.7" />
                <ellipse cx="240" cy="160" rx="15" ry="40" fill="#0A5" stroke="#333" stroke-width="2" opacity="0.7" transform="rotate(120 240 160)" />
                <ellipse cx="160" cy="160" rx="15" ry="40" fill="#0A5" stroke="#333" stroke-width="2" opacity="0.7" transform="rotate(240 160 160)" />
                <text x="210" y="180" font-size="9" fill="black">Blades</text>
            </g>
            <g class="part" data-info="Electrical component that drives the blades.">
                <circle cx="200" cy="150" r="15" fill="#555" stroke="#333" stroke-width="2" />
                <text x="200" y="155" text-anchor="middle" font-size="8" fill="white">⚙</text>
                <text x="220" y="175" font-size="9" fill="black">Motor</text>
            </g>
            <g class="part" data-info="Provides stability for standing fans.">
                <ellipse cx="200" cy="250" rx="50" ry="20" fill="#888" stroke="#333" stroke-width="2" />
                <line x1="200" y1="240" x2="200" y2="250" stroke="#666" stroke-width="4" />
                <text x="200" y="270" text-anchor="middle" font-size="9" fill="black">Base</text>
            </g>
            <g class="part" data-info="Allows adjustment of rotation speed.">
                <rect x="180" y="215" width="40" height="8" fill="#777" stroke="#333" stroke-width="1" rx="4" />
                <circle cx="185" cy="219" r="3" fill="#FFD700" />
                <text x="200" y="235" text-anchor="middle" font-size="8" fill="black">Speed</text>
            </g>
        </svg>`,
        parts: [
            { name: "Blades", info: "Rotating surfaces that push air." },
            { name: "Motor", info: "Electrical component that drives the blades." },
            { name: "Housing", info: "Protective shell around the blades." },
            { name: "Base", info: "Provides stability for standing fans." },
            { name: "Speed Control", info: "Allows adjustment of rotation speed." }
        ]
    },
    "guitar": {
        description: "A stringed musical instrument played by plucking or strumming.",
        howItWorks: "Vibrating strings are plucked or strummed, creating sound waves that resonate through the hollow body, amplifying the tone.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="The hollow chamber that amplifies sound.">
                <ellipse cx="120" cy="150" rx="45" ry="65" fill="#8B4513" stroke="#654321" stroke-width="2" />
                <circle cx="120" cy="150" r="20" fill="none" stroke="#D4A574" stroke-width="2" />
                <text x="120" y="200" text-anchor="middle" font-size="9" fill="white">Body</text>
            </g>
            <g class="part" data-info="Provides fingerboard and frets for playing.">
                <rect x="160" y="80" width="120" height="40" fill="#D2691E" stroke="#654321" stroke-width="1" />
                <line x1="165" y1="80" x2="165" y2="120" stroke="#666" stroke-width="1" />
                <line x1="175" y1="80" x2="175" y2="120" stroke="#666" stroke-width="1" />
                <line x1="185" y1="80" x2="185" y2="120" stroke="#666" stroke-width="1" />
                <line x1="195" y1="80" x2="195" y2="120" stroke="#666" stroke-width="1" />
                <line x1="205" y1="80" x2="205" y2="120" stroke="#666" stroke-width="1" />
                <line x1="215" y1="80" x2="215" y2="120" stroke="#666" stroke-width="1" />
                <line x1="225" y1="80" x2="225" y2="120" stroke="#666" stroke-width="1" />
                <line x1="235" y1="80" x2="235" y2="120" stroke="#666" stroke-width="1" />
                <line x1="245" y1="80" x2="245" y2="120" stroke="#666" stroke-width="1" />
                <line x1="255" y1="80" x2="255" y2="120" stroke="#666" stroke-width="1" />
                <text x="220" y="60" font-size="9" fill="black">Neck</text>
            </g>
            <g class="part" data-info="Metal bars that shorten the string length.">
                <line x1="165" y1="80" x2="165" y2="120" stroke="#AAA" stroke-width="2" />
                <line x1="205" y1="80" x2="205" y2="120" stroke="#AAA" stroke-width="2" />
                <line x1="245" y1="80" x2="245" y2="120" stroke="#AAA" stroke-width="2" />
                <text x="240" y="135" font-size="8" fill="black">Frets</text>
            </g>
            <g class="part" data-info="Vibrate to produce musical notes.">
                <line x1="120" y1="150" x2="280" y2="140" stroke="#555" stroke-width="1" />
                <line x1="120" y1="155" x2="280" y2="145" stroke="#555" stroke-width="1" />
                <line x1="120" y1="160" x2="280" y2="150" stroke="#555" stroke-width="1" />
                <line x1="120" y1="165" x2="280" y2="155" stroke="#555" stroke-width="1" />
                <line x1="120" y1="170" x2="280" y2="160" stroke="#555" stroke-width="1" />
                <line x1="120" y1="175" x2="280" y2="165" stroke="#555" stroke-width="1" />
                <text x="260" y="180" font-size="9" fill="black">Strings</text>
            </g>
            <g class="part" data-info="Adjust string tension and pitch.">
                <circle cx="290" cy="140" r="4" fill="#888" stroke="#333" stroke-width="1" />
                <circle cx="290" cy="150" r="4" fill="#888" stroke="#333" stroke-width="1" />
                <circle cx="290" cy="160" r="4" fill="#888" stroke="#333" stroke-width="1" />
                <circle cx="290" cy="170" r="4" fill="#888" stroke="#333" stroke-width="1" />
                <text x="305" y="160" font-size="8" fill="black">Tuning</text>
            </g>
        </svg>`,
        parts: [
            { name: "Body", info: "The hollow chamber that amplifies sound." },
            { name: "Strings", info: "Vibrate to produce musical notes." },
            { name: "Neck", info: "Provides fingerboard and frets for playing." },
            { name: "Frets", info: "Metal bars that shorten the string length." },
            { name: "Tuning Pegs", info: "Adjust string tension and pitch." },
            { name: "Pickups", info: "Capture vibrations for electric guitars." }
        ]
    },
    "hammer": {
        description: "A tool for driving nails or breaking objects.",
        howItWorks: "The head delivers impact force to the target. The mass and velocity create powerful blows for driving or striking.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="The heavy metal part that strikes.">
                <rect x="80" y="50" width="60" height="50" fill="#555" stroke="#333" stroke-width="2" />
                <text x="110" y="80" text-anchor="middle" font-size="9" fill="white">Head</text>
            </g>
            <g class="part" data-info="The striking surface.">
                <rect x="90" y="60" width="40" height="15" fill="#666" stroke="#333" stroke-width="1" />
                <text x="110" y="130" text-anchor="middle" font-size="9" fill="black">Face</text>
            </g>
            <g class="part" data-info="The curved end for pulling nails.">
                <path d="M 80 75 Q 60 85 70 105" fill="none" stroke="#555" stroke-width="8" stroke-linecap="round" />
                <text x="50" y="95" font-size="9" fill="black">Claw</text>
            </g>
            <g class="part" data-info="Connects the head to the handle.">
                <rect x="105" y="100" width="8" height="40" fill="#555" stroke="#333" stroke-width="1" />
                <text x="130" y="120" font-size="9" fill="black">Neck</text>
            </g>
            <g class="part" data-info="The wooden or fiberglass grip.">
                <rect x="100" y="140" width="18" height="120" fill="#8B4513" stroke="#654321" stroke-width="2" rx="4" />
                <line x1="103" y1="160" x2="115" y2="160" stroke="#A0522D" stroke-width="1" />
                <line x1="103" y1="180" x2="115" y2="180" stroke="#A0522D" stroke-width="1" />
                <line x1="103" y1="200" x2="115" y2="200" stroke="#A0522D" stroke-width="1" />
                <line x1="103" y1="220" x2="115" y2="220" stroke="#A0522D" stroke-width="1" />
                <text x="130" y="210" font-size="9" fill="black">Handle</text>
            </g>
        </svg>`,
        parts: [
            { name: "Head", info: "The heavy metal part that strikes." },
            { name: "Handle", info: "The wooden or fiberglass grip." },
            { name: "Claw", info: "The curved end for pulling nails." },
            { name: "Face", info: "The striking surface." },
            { name: "Neck", info: "Connects the head to the handle." }
        ]
    },
    "knife": {
        description: "A sharp tool used for cutting food or materials.",
        howItWorks: "The blade applies pressure to separate materials by shearing.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="The sharp, metal edge that does the cutting.">
                <polygon points="200,40 250,250 230,250 185,40" fill="#888" stroke="#333" stroke-width="1" />
                <line x1="192" y1="40" x2="240" y2="250" stroke="#AAA" stroke-width="0.5" opacity="0.5" />
                <text x="265" y="150" font-size="10" fill="black">Blade</text>
            </g>
            <g class="part" data-info="The sharpened line that cuts.">
                <line x1="195" y1="40" x2="235" y2="245" stroke="#FFD700" stroke-width="1" />
                <text x="250" y="200" font-size="9" fill="black">Edge</text>
            </g>
            <g class="part" data-info="The extension of the blade into the handle for strength.">
                <polygon points="200,250 230,250 235,280 195,280" fill="#666" stroke="#333" stroke-width="1" />
                <text x="200" y="295" text-anchor="middle" font-size="9" fill="black">Tang</text>
            </g>
            <g class="part" data-info="The grip made of wood, plastic, or metal for holding.">
                <rect x="150" y="270" width="100" height="30" fill="#654321" stroke="#333" stroke-width="2" rx="3" />
                <line x1="155" y1="275" x2="245" y2="275" stroke="#8B4513" stroke-width="1" />
                <line x1="155" y1="283" x2="245" y2="283" stroke="#8B4513" stroke-width="1" />
                <line x1="155" y1="291" x2="245" y2="291" stroke="#8B4513" stroke-width="1" />
                <text x="200" y="310" text-anchor="middle" font-size="9" fill="black">Handle</text>
            </g>
            <g class="part" data-info="The fasteners holding the scales together.">
                <circle cx="170" cy="280" r="2" fill="#FFD700" />
                <circle cx="200" cy="290" r="2" fill="#FFD700" />
                <circle cx="230" cy="285" r="2" fill="#FFD700" />
                <text x="270" y="290" font-size="8" fill="black">Rivets</text>
            </g>
        </svg>`,
        parts: [
            { name: "Blade", info: "The sharp, metal edge that does the cutting." },
            { name: "Tang", info: "The extension of the blade into the handle for strength." },
            { name: "Handle", info: "The grip made of wood, plastic, or metal for holding." },
            { name: "Rivets", info: "The fasteners holding the scales together." },
            { name: "Edge", info: "The sharpened line that cuts." }
        ]
    },
    "lamp": {
        description: "A device that produces light for illumination.",
        howItWorks: "Electricity passes through a filament or LED, causing it to emit light. The shade diffuses and directs this light.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="The stable foundation of the lamp.">
                <ellipse cx="200" cy="260" rx="60" ry="20" fill="#333" stroke="#111" stroke-width="2" />
                <text x="200" y="275" text-anchor="middle" font-size="9" fill="white">Base</text>
            </g>
            <g class="part" data-info="Holds the shade at the desired height.">
                <line x1="200" y1="240" x2="200" y2="80" stroke="#555" stroke-width="4" />
                <text x="220" y="160" font-size="9" fill="black">Pole</text>
            </g>
            <g class="part" data-info="The light source (filament, LED, or fluorescent).">
                <circle cx="200" cy="70" r="8" fill="#FFE4B5" stroke="#FF8C00" stroke-width="2" />
                <circle cx="200" cy="70" r="5" fill="#FFFF99" />
                <path d="M 200 60 Q 195 50 200 40" fill="none" stroke="#FF6600" stroke-width="1" />
                <path d="M 200 60 Q 205 50 200 40" fill="none" stroke="#FF6600" stroke-width="1" />
                <text x="220" y="75" font-size="9" fill="black">Bulb</text>
            </g>
            <g class="part" data-info="Diffuses light and provides direction.">
                <path d="M 150 100 L 140 150 L 260 150 L 250 100" fill="#F5DEB3" stroke="#D2B48C" stroke-width="2" />
                <ellipse cx="200" cy="100" rx="50" ry="5" fill="none" stroke="#D2B48C" stroke-width="1" />
                <ellipse cx="200" cy="150" rx="60" ry="10" fill="none" stroke="#D2B48C" stroke-width="1" />
                <text x="280" y="130" font-size="9" fill="black">Shade</text>
            </g>
            <g class="part" data-info="Controls the power on and off.">
                <rect x="195" y="200" width="10" height="5" fill="#999" stroke="#333" stroke-width="1" rx="2" />
                <circle cx="198" cy="202.5" r="1.5" fill="#FFD700" />
                <text x="215" y="210" font-size="8" fill="black">Switch</text>
            </g>
            <g class="part" data-info="Delivers electricity to the bulb.">
                <path d="M 200 265 Q 220 265 220 240" fill="none" stroke="#333" stroke-width="2" />
                <text x="230" y="255" font-size="8" fill="black">Cord</text>
            </g>
        </svg>`,
        parts: [
            { name: "Base", info: "The stable foundation of the lamp." },
            { name: "Pole", info: "Holds the shade at the desired height." },
            { name: "Bulb", info: "The light source (filament, LED, or fluorescent)." },
            { name: "Shade", info: "Diffuses light and provides direction." },
            { name: "Switch", info: "Controls the power on and off." },
            { name: "Cord", info: "Delivers electricity to the bulb." }
        ]
    },
    "microscope": {
        description: "An optical instrument used to view tiny objects magnified many times.",
        howItWorks: "Lenses focus light through a specimen, magnifying its image so small details become visible.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="The lens you look through.">
                <circle cx="200" cy="70" r="12" fill="none" stroke="#555" stroke-width="3" />
                <circle cx="200" cy="70" r="8" fill="none" stroke="#777" stroke-width="1" />
                <circle cx="200" cy="70" r="5" fill="#AAF" opacity="0.3" />
                <text x="200" y="100" text-anchor="middle" font-size="9" fill="black">Eyepiece</text>
            </g>
            <g class="part" data-info="Creates the primary magnified image.">
                <circle cx="200" cy="150" r="15" fill="none" stroke="#555" stroke-width="3" />
                <circle cx="200" cy="150" r="10" fill="none" stroke="#777" stroke-width="1" />
                <circle cx="200" cy="150" r="6" fill="#AAF" opacity="0.3" />
                <text x="200" y="180" text-anchor="middle" font-size="9" fill="black">Objective</text>
            </g>
            <g class="part" data-info="Platform holding the specimen.">
                <rect x="170" y="185" width="60" height="4" fill="#666" stroke="#333" stroke-width="1" />
                <rect x="172" y="188" width="56" height="3" fill="#888" />
                <text x="200" y="210" text-anchor="middle" font-size="9" fill="black">Stage</text>
            </g>
            <g class="part" data-info="Illuminates the specimen from below.">
                <circle cx="200" cy="220" r="8" fill="#FFD700" stroke="#FF8C00" stroke-width="2" />
                <circle cx="200" cy="220" r="4" fill="#FFFF99" />
                <text x="220" y="230" font-size="8" fill="black">Light</text>
            </g>
            <g class="part" data-info="Adjusts sharpness of the image.">
                <rect x="85" y="120" width="8" height="80" fill="#555" stroke="#333" stroke-width="2" rx="2" />
                <circle cx="89" cy="140" r="4" fill="#666" />
                <circle cx="89" cy="160" r="4" fill="#666" />
                <circle cx="89" cy="180" r="4" fill="#666" />
                <text x="70" y="160" font-size="8" fill="black">Focus</text>
            </g>
            <g class="part" data-info="The structural support base.">
                <rect x="150" y="240" width="100" height="15" fill="#333" stroke="#111" stroke-width="2" rx="3" />
                <text x="200" y="255" text-anchor="middle" font-size="8" fill="white">Base</text>
            </g>
        </svg>`,
        parts: [
            { name: "Eyepiece", info: "The lens you look through." },
            { name: "Objective Lens", info: "Creates the primary magnified image." },
            { name: "Stage", info: "Platform holding the specimen." },
            { name: "Light Source", info: "Illuminates the specimen from below." },
            { name: "Focus Knob", info: "Adjusts sharpness of the image." }
        ]
    },
    "pencil": {
        description: "A writing instrument made of wood and graphite.",
        howItWorks: "The graphite core leaves a mark on paper when rubbed against it, allowing writing and drawing.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="Protects the graphite and provides grip.">
                <rect x="100" y="120" width="200" height="16" fill="#D2691E" stroke="#8B4513" stroke-width="2" rx="8" />
                <line x1="100" y1="120" x2="300" y2="120" stroke="#A0522D" stroke-width="1" />
                <text x="200" y="140" text-anchor="middle" font-size="9" fill="black">Wood</text>
            </g>
            <g class="part" data-info="The dark marking substance in the center.">
                <rect x="108" y="126" width="184" height="4" fill="#222" stroke="#111" stroke-width="1" />
                <text x="200" y="155" text-anchor="middle" font-size="9" fill="black">Graphite</text>
            </g>
            <g class="part" data-info="The band holding the eraser to the wood.">
                <rect x="95" y="115" width="20" height="26" fill="#C0C0C0" stroke="#888" stroke-width="2" rx="2" />
                <line x1="100" y1="120" x2="110" y2="120" stroke="#A9A9A9" stroke-width="1" />
                <line x1="100" y1="130" x2="110" y2="130" stroke="#A9A9A9" stroke-width="1" />
                <text x="75" y="140" font-size="8" fill="black">Ferrule</text>
            </g>
            <g class="part" data-info="Removes pencil marks from paper.">
                <rect x="75" y="118" width="20" height="20" fill="#FF6B6B" stroke="#CC0000" stroke-width="1" rx="2" />
                <text x="65" y="145" font-size="8" fill="black">Eraser</text>
            </g>
            <g class="part" data-info="The sharpened point used for writing.">
                <polygon points="310,128 330,128 320,110" fill="#222" stroke="#111" stroke-width="1" />
                <polygon points="310,128 330,128 320,146" fill="#D2691E" stroke="#8B4513" stroke-width="1" />
                <line x1="320" y1="110" x2="320" y2="146" stroke="#FFD700" stroke-width="0.5" opacity="0.7" />
                <text x="330" y="140" font-size="8" fill="black">Tip</text>
            </g>
        </svg>`,
        parts: [
            { name: "Graphite Core", info: "The dark marking substance in the center." },
            { name: "Wood Casing", info: "Protects the graphite and provides grip." },
            { name: "Eraser", info: "Removes pencil marks from paper." },
            { name: "Metal Ferrule", info: "The band holding the eraser to the wood." },
            { name: "Tip", info: "The sharpened point used for writing." }
        ]
    },
    "screw": {
        description: "A fastener with a helical ridge for screwing into materials.",
        howItWorks: "It rotates into a pre-drilled hole to hold parts together securely.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="The flat top part where the screwdriver engages.">
                <circle cx="200" cy="80" r="18" fill="#888" stroke="#333" stroke-width="2" />
                <line x1="185" y1="80" x2="215" y2="80" stroke="#AAA" stroke-width="2" />
                <text x="200" y="120" text-anchor="middle" font-size="9" fill="black">Head</text>
            </g>
            <g class="part" data-info="The spiraling ridges that grip the material.">
                <line x1="200" y1="95" x2="205" y2="110" stroke="#666" stroke-width="1" />
                <line x1="200" y1="110" x2="205" y2="125" stroke="#666" stroke-width="1" />
                <line x1="200" y1="125" x2="205" y2="140" stroke="#666" stroke-width="1" />
                <line x1="200" y1="140" x2="205" y2="155" stroke="#666" stroke-width="1" />
                <line x1="200" y1="155" x2="205" y2="170" stroke="#666" stroke-width="1" />
                <line x1="200" y1="170" x2="205" y2="185" stroke="#666" stroke-width="1" />
                <line x1="200" y1="185" x2="205" y2="200" stroke="#666" stroke-width="1" />
                <line x1="200" y1="200" x2="205" y2="215" stroke="#666" stroke-width="1" />
                <text x="220" y="160" font-size="9" fill="black">Thread</text>
            </g>
            <g class="part" data-info="The long cylindrical body of the screw.">
                <rect x="195" y="95" width="10" height="135" fill="#777" stroke="#333" stroke-width="1" />
                <text x="215" y="165" font-size="9" fill="black">Shaft</text>
            </g>
            <g class="part" data-info="The tip that enters the material first.">
                <polygon points="200,230 195,245 205,245" fill="#666" stroke="#333" stroke-width="1" />
                <text x="200" y="260" text-anchor="middle" font-size="9" fill="black">Point</text>
            </g>
        </svg>`,
        parts: [
            { name: "Head", info: "The flat top part where the screwdriver engages." },
            { name: "Shaft", info: "The long cylindrical body of the screw." },
            { name: "Thread", info: "The spiraling ridges that grip the material." },
            { name: "Point", info: "The tip that enters the material first." }
        ],
        tools: ["Screwdriver", "Drill", "Screw gun"],
        fasteners: [
            { component: "Laptop Chassis", type: "M2 Phillips Screw", tool: "#00 Phillips Screwdriver" },
            { component: "Bicycle Pedal", type: "Hex Bolt", tool: "15mm Pedal Wrench" },
            { component: "Door Hinge", type: "Wood Screw", tool: "Pozidriv or Flathead" }
        ]
    },
    "shoe": {
        description: "A protective covering for the foot, typically made of leather or synthetic material.",
        howItWorks: "The sole provides cushioning and grip, while the upper keeps the foot in place, protecting it from impact and elements.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="The bottom part that contacts the ground.">
                <ellipse cx="200" cy="220" rx="70" ry="20" fill="#333" stroke="#111" stroke-width="2" />
                <text x="200" y="235" text-anchor="middle" font-size="9" fill="white">Sole</text>
            </g>
            <g class="part" data-info="The inner bottom providing comfort and support.">
                <ellipse cx="200" cy="215" rx="65" ry="8" fill="#888" stroke="#333" stroke-width="1" />
                <text x="200" y="250" text-anchor="middle" font-size="9" fill="black">Insole</text>
            </g>
            <g class="part" data-info="The raised back portion supporting the heel bone.">
                <ellipse cx="150" cy="195" rx="25" ry="35" fill="#4169E1" stroke="#333" stroke-width="2" />
                <ellipse cx="150" cy="200" rx="20" ry="20" fill="#6495ED" />
                <text x="150" y="210" text-anchor="middle" font-size="9" fill="white">Heel</text>
            </g>
            <g class="part" data-info="The top covering that surrounds the foot.">
                <path d="M 155 185 Q 200 140 245 185 Q 240 200 200 210 Q 160 200 155 185" fill="#1E90FF" stroke="#333" stroke-width="2" />
                <text x="200" y="195" text-anchor="middle" font-size="9" fill="white">Upper</text>
            </g>
            <g class="part" data-info="String fasteners for tightening the shoe.">
                <line x1="180" y1="170" x2="180" y2="195" stroke="#FFD700" stroke-width="2" />
                <line x1="220" y1="170" x2="220" y2="195" stroke="#FFD700" stroke-width="2" />
                <line x1="180" y1="175" x2="220" y2="185" stroke="#FFD700" stroke-width="1.5" />
                <line x1="180" y1="185" x2="220" y2="175" stroke="#FFD700" stroke-width="1.5" />
                <text x="260" y="185" font-size="9" fill="black">Laces</text>
            </g>
            <g class="part" data-info="The plastic tip at the end of each shoelace.">
                <circle cx="177" cy="195" r="2" fill="#666" />
                <circle cx="223" cy="195" r="2" fill="#666" />
                <text x="250" y="200" font-size="8" fill="black">Aglet</text>
            </g>
        </svg>`,
        parts: [
            { name: "Sole", info: "The bottom part that contacts the ground." },
            { name: "Heel", info: "The raised back portion supporting the heel bone." },
            { name: "Upper", info: "The top covering that surrounds the foot." },
            { name: "Insole", info: "The inner bottom providing comfort and support." },
            { name: "Laces", info: "String fasteners for tightening the shoe." },
            { name: "Aglet", info: "The plastic tip at the end of each shoelace." }
        ]
    },
    "telescope": {
        description: "An optical instrument used to view distant objects in space.",
        howItWorks: "Lenses or mirrors gather and focus light, magnifying the image so distant stars and planets become visible.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="Collects light from distant objects.">
                <circle cx="100" cy="150" r="20" fill="none" stroke="#555" stroke-width="3" />
                <circle cx="100" cy="150" r="15" fill="none" stroke="#777" stroke-width="1" />
                <path d="M 100 135 L 95 130 M 100 135 L 105 130 M 100 135 L 100 125" stroke="#AAF" stroke-width="1" opacity="0.5" />
                <text x="100" y="185" text-anchor="middle" font-size="9" fill="black">Primary</text>
            </g>
            <g class="part" data-info="Directs light to the eyepiece.">
                <circle cx="160" cy="160" r="8" fill="none" stroke="#555" stroke-width="2" />
                <circle cx="160" cy="160" r="5" fill="none" stroke="#777" stroke-width="1" />
                <path d="M 160 155 L 158 150 M 160 155 L 162 150" stroke="#AAF" stroke-width="0.5" opacity="0.5" />
                <text x="180" y="175" font-size="8" fill="black">Secondary</text>
            </g>
            <g class="part" data-info="The lens you look through.">
                <circle cx="280" cy="150" r="10" fill="none" stroke="#555" stroke-width="2" />
                <circle cx="280" cy="150" r="6" fill="none" stroke="#777" stroke-width="1" />
                <circle cx="280" cy="150" r="3" fill="#AAF" opacity="0.3" />
                <text x="285" y="175" font-size="8" fill="black">Eyepiece</text>
            </g>
            <g class="part" data-info="Structural body holding all optical elements.">
                <rect x="120" y="140" width="150" height="20" fill="#333" stroke="#111" stroke-width="2" rx="3" />
                <line x1="130" y1="140" x2="130" y2="160" stroke="#555" stroke-width="1" />
                <line x1="150" y1="140" x2="150" y2="160" stroke="#555" stroke-width="1" />
                <line x1="170" y1="140" x2="170" y2="160" stroke="#555" stroke-width="1" />
                <line x1="190" y1="140" x2="190" y2="160" stroke="#555" stroke-width="1" />
                <line x1="210" y1="140" x2="210" y2="160" stroke="#555" stroke-width="1" />
                <line x1="230" y1="140" x2="230" y2="160" stroke="#555" stroke-width="1" />
                <line x1="250" y1="140" x2="250" y2="160" stroke="#555" stroke-width="1" />
                <text x="200" y="190" text-anchor="middle" font-size="9" fill="black">Tube</text>
            </g>
            <g class="part" data-info="Allows pointing and tracking objects.">
                <g transform="translate(200, 180)">
                    <circle cx="0" cy="0" r="15" fill="#555" stroke="#333" stroke-width="2" />
                    <circle cx="0" cy="0" r="10" fill="none" stroke="#777" stroke-width="1" />
                    <rect x="-2" y="-8" width="4" height="16" fill="#888" opacity="0.5" />
                    <circle cx="0" cy="8" r="2" fill="#FFD700" />
                </g>
                <text x="230" y="200" font-size="8" fill="black">Mount</text>
            </g>
        </svg>`,
        parts: [
            { name: "Primary Mirror", info: "Collects light from distant objects." },
            { name: "Secondary Mirror", info: "Directs light to the eyepiece." },
            { name: "Eyepiece", info: "The lens you look through." },
            { name: "Tube", info: "Structural body holding all optical elements." },
            { name: "Mount", info: "Allows pointing and tracking objects." }
        ]
    },
    "umbrella": {
        description: "A portable canopy used for protection from rain or sun.",
        howItWorks: "The fabric canopy blocks water or UV rays, while the frame holds it open and the handle provides control.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="The fabric that provides coverage.">
                <path d="M 80 120 Q 200 40 320 120 Q 280 160 200 170 Q 120 160 80 120" fill="#FF6B6B" stroke="#CC0000" stroke-width="2" />
                <path d="M 100 125 Q 200 55 300 125" fill="none" stroke="#FF8888" stroke-width="1" opacity="0.5" />
                <path d="M 110 135 Q 200 70 290 135" fill="none" stroke="#FF8888" stroke-width="1" opacity="0.5" />
                <text x="200" y="90" text-anchor="middle" font-size="10" fill="white">Canopy</text>
            </g>
            <g class="part" data-info="Ribs and stretchers that hold the shape.">
                <line x1="200" y1="170" x2="85" y2="120" stroke="#444" stroke-width="2" />
                <line x1="200" y1="170" x2="140" y2="70" stroke="#444" stroke-width="1.5" />
                <line x1="200" y1="170" x2="200" y2="50" stroke="#444" stroke-width="1.5" />
                <line x1="200" y1="170" x2="260" y2="70" stroke="#444" stroke-width="1.5" />
                <line x1="200" y1="170" x2="320" y2="120" stroke="#444" stroke-width="2" />
                <text x="220" y="135" font-size="8" fill="black">Ribs</text>
            </g>
            <g class="part" data-info="The central shaft supporting the canopy.">
                <line x1="200" y1="170" x2="200" y2="260" stroke="#8B4513" stroke-width="6" stroke-linecap="round" />
                <text x="220" y="215" font-size="9" fill="black">Pole</text>
            </g>
            <g class="part" data-info="The grip for holding the umbrella.">
                <path d="M 195 250 Q 185 265 200 270" fill="none" stroke="#D2B48C" stroke-width="8" stroke-linecap="round" />
                <text x="210" y="275" font-size="9" fill="black">Handle</text>
            </g>
            <g class="part" data-info="The bottom cap of the pole.">
                <circle cx="200" cy="268" r="6" fill="#555" stroke="#333" stroke-width="1" />
                <text x="200" y="290" text-anchor="middle" font-size="8" fill="black">Ferrule</text>
            </g>
            <g class="part" data-info="The sliding collar that opens and closes the umbrella.">
                <circle cx="200" cy="210" r="8" fill="#999" stroke="#333" stroke-width="2" />
                <circle cx="200" cy="210" r="5" fill="#AAA" />
                <text x="215" y="220" font-size="8" fill="black">Runner</text>
            </g>
        </svg>`,
        parts: [
            { name: "Canopy", info: "The fabric that provides coverage." },
            { name: "Frame", info: "Ribs and stretchers that hold the shape." },
            { name: "Pole", info: "The central shaft supporting the canopy." },
            { name: "Handle", info: "The grip for holding the umbrella." },
            { name: "Ferrule", info: "The bottom cap of the pole." },
            { name: "Runner", info: "The sliding collar that opens and closes the umbrella." }
        ]
    },
    "watch": {
        description: "A portable timepiece worn on the wrist.",
        howItWorks: "Internal gears or quartz oscillations count time precisely, moving hands or displaying digits to show time.",
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="The metal or plastic housing.">
                <circle cx="200" cy="150" r="75" fill="#C0C0C0" stroke="#888" stroke-width="3" />
                <circle cx="200" cy="150" r="70" fill="#E8E8E8" stroke="#999" stroke-width="1" />
                <text x="200" y="240" text-anchor="middle" font-size="9" fill="black">Case</text>
            </g>
            <g class="part" data-info="The dial showing time.">
                <circle cx="200" cy="150" r="65" fill="white" stroke="#333" stroke-width="2" />
                <text x="200" y="85" text-anchor="middle" font-size="10" fill="black">12</text>
                <text x="265" y="155" text-anchor="middle" font-size="10" fill="black">3</text>
                <text x="200" y="225" text-anchor="middle" font-size="10" fill="black">6</text>
                <text x="135" y="155" text-anchor="middle" font-size="10" fill="black">9</text>
                <text x="200" y="170" text-anchor="middle" font-size="8" fill="black">Face</text>
            </g>
            <g class="part" data-info="Point to hours, minutes, and seconds.">
                <line x1="200" y1="150" x2="200" y2="110" stroke="#333" stroke-width="5" stroke-linecap="round" />
                <line x1="200" y1="150" x2="230" y2="125" stroke="#555" stroke-width="3" stroke-linecap="round" />
                <line x1="200" y1="150" x2="200" y2="95" stroke="#C00" stroke-width="1.5" stroke-linecap="round" />
                <text x="235" y="155" font-size="8" fill="black">Hands</text>
            </g>
            <g class="part" data-info="The transparent cover protecting the face.">
                <circle cx="200" cy="150" r="60" fill="none" stroke="#AAA" stroke-width="2" opacity="0.7" />
                <path d="M 180 110 Q 200 100 220 110" fill="none" stroke="#DDD" stroke-width="1" opacity="0.5" />
                <text x="200" y="225" text-anchor="middle" font-size="9" fill="black">Crystal</text>
            </g>
            <g class="part" data-info="The strap that holds the watch to your wrist.">
                <rect x="185" y="75" width="30" height="20" fill="#8B4513" stroke="#654321" stroke-width="1" rx="3" />
                <rect x="185" y="225" width="30" height="20" fill="#8B4513" stroke="#654321" stroke-width="1" rx="3" />
                <line x1="195" y1="80" x2="195" y2="75" stroke="#654321" stroke-width="1" />
                <line x1="205" y1="80" x2="205" y2="75" stroke="#654321" stroke-width="1" />
                <line x1="195" y1="225" x2="195" y2="220" stroke="#654321" stroke-width="1" />
                <line x1="205" y1="225" x2="205" y2="220" stroke="#654321" stroke-width="1" />
                <text x="240" y="160" font-size="8" fill="black">Band</text>
            </g>
            <g class="part" data-info="The internal mechanism keeping time.">
                <circle cx="200" cy="150" r="12" fill="#888" stroke="#333" stroke-width="1" />
                <text x="200" y="154" text-anchor="middle" font-size="8" fill="white">⚙</text>
                <text x="200" y="180" text-anchor="middle" font-size="8" fill="black">Movement</text>
            </g>
        </svg>`,
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
            <g class="part" data-info="The metal or plastic housing.">
                <circle cx="200" cy="150" r="75" fill="#C0C0C0" stroke="#888" stroke-width="3" />
                <circle cx="200" cy="150" r="70" fill="#E8E8E8" stroke="#999" stroke-width="1" />
                <text x="200" y="240" text-anchor="middle" font-size="9" fill="black">Case</text>
            </g>
            <g class="part" data-info="The dial showing time.">
                <circle cx="200" cy="150" r="65" fill="white" stroke="#333" stroke-width="2" />
                <text x="200" y="85" text-anchor="middle" font-size="10" fill="black">12</text>
                <text x="265" y="155" text-anchor="middle" font-size="10" fill="black">3</text>
                <text x="200" y="225" text-anchor="middle" font-size="10" fill="black">6</text>
                <text x="135" y="155" text-anchor="middle" font-size="10" fill="black">9</text>
                <text x="200" y="170" text-anchor="middle" font-size="8" fill="black">Face</text>
            </g>
            <g class="part" data-info="Point to hours, minutes, and seconds.">
                <line x1="200" y1="150" x2="200" y2="110" stroke="#333" stroke-width="5" stroke-linecap="round" />
                <line x1="200" y1="150" x2="230" y2="125" stroke="#555" stroke-width="3" stroke-linecap="round" />
                <line x1="200" y1="150" x2="200" y2="95" stroke="#C00" stroke-width="1.5" stroke-linecap="round" />
                <text x="235" y="155" font-size="8" fill="black">Hands</text>
            </g>
            <g class="part" data-info="The transparent cover protecting the face.">
                <circle cx="200" cy="150" r="60" fill="none" stroke="#AAA" stroke-width="2" opacity="0.7" />
                <path d="M 180 110 Q 200 100 220 110" fill="none" stroke="#DDD" stroke-width="1" opacity="0.5" />
                <text x="200" y="225" text-anchor="middle" font-size="9" fill="black">Crystal</text>
            </g>
            <g class="part" data-info="The strap that holds the watch to your wrist.">
                <rect x="185" y="75" width="30" height="20" fill="#8B4513" stroke="#654321" stroke-width="1" rx="3" />
                <rect x="185" y="225" width="30" height="20" fill="#8B4513" stroke="#654321" stroke-width="1" rx="3" />
                <line x1="195" y1="80" x2="195" y2="75" stroke="#654321" stroke-width="1" />
                <line x1="205" y1="80" x2="205" y2="75" stroke="#654321" stroke-width="1" />
                <line x1="195" y1="225" x2="195" y2="220" stroke="#654321" stroke-width="1" />
                <line x1="205" y1="225" x2="205" y2="220" stroke="#654321" stroke-width="1" />
                <text x="240" y="160" font-size="8" fill="black">Band</text>
            </g>
            <g class="part" data-info="The internal mechanism keeping time.">
                <circle cx="200" cy="150" r="12" fill="#888" stroke="#333" stroke-width="1" />
                <text x="200" y="154" text-anchor="middle" font-size="8" fill="white">⚙</text>
                <text x="200" y="180" text-anchor="middle" font-size="8" fill="black">Movement</text>
            </g>
        </svg>`,
        parts: [
            { name: "Case", info: "The metal or plastic housing." },
            { name: "Face", info: "The dial showing time." },
            { name: "Hands", info: "Point to hours, minutes, and seconds." },
            { name: "Crystal", info: "The transparent cover protecting the face." },
            { name: "Band", info: "The strap that holds the watch to your wrist." },
            { name: "Movement", info: "The internal mechanism keeping time." }
        ]
    }
};

document.getElementById('searchButton').addEventListener('click', () => {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    if (data[query]) {
        showResults();
        displayObject(query, data[query]);
    } else {
        showResults();
        showItemsList();
    }
});

document.getElementById('searchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('searchButton').click();
    }
});

document.getElementById('darkModeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('anatomyDarkMode', isDark);
    document.getElementById('darkModeToggle').textContent = isDark ? '🌙' : '☀️';
});

// Load dark mode preference
window.addEventListener('load', () => {
    const isDarkMode = localStorage.getItem('anatomyDarkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark');
        document.getElementById('darkModeToggle').textContent = '🌙';
    }
});

function showItemsList() {
    showResults();
    const available = Object.keys(data).sort();
    const itemsHTML = available.map(item => 
        `<button class="item-btn" onclick="searchItem('${item}')">${item}</button>`
    ).join('');
    
    const contentContainer = document.getElementById('content');
    contentContainer.innerHTML = `
        <h2>Explore Items</h2>
        <p>Select an item below to discover its anatomy:</p>
        <div class="items-list">${itemsHTML}</div>
    `;
    contentContainer.classList.add('active');
    document.getElementById('diagram').innerHTML = '';
}

function searchItem(itemName) {
    document.getElementById('searchInput').value = itemName;
    if (data[itemName]) {
        showResults();
        displayObject(itemName, data[itemName]);
    }
}

function displayObject(name, obj) {
    // Create content
    let html = `<h2>${name.toUpperCase()}</h2>`;
    html += `<p><strong>Description</strong><br>${obj.description}</p>`;
    html += `<p><strong>How it works</strong><br>${obj.howItWorks}</p>`;
    
    if (obj.parts) {
        html += '<h3>Anatomy</h3><ul>';
        obj.parts.forEach(part => {
            html += `<li><span class="part" data-info="${part.info}">${part.name}</span></li>`;
        });
        html += '</ul>';
    }
    
    if (obj.tools) {
        html += '<h3>Compatible Tools</h3><ul>';
        obj.tools.forEach(tool => {
            html += `<li>${tool}</li>`;
        });
        html += '</ul>';
    }
    
    if (obj.fasteners) {
        html += '<h3>Tool-Link System</h3><table><tr><th>Component</th><th>Fastener Type</th><th>Required Tool</th></tr>';
        obj.fasteners.forEach(f => {
            html += `<tr><td>${f.component}</td><td>${f.type}</td><td>${f.tool}</td></tr>`;
        });
        html += '</table>';
    }
    
    // Update content
    const contentContainer = document.getElementById('content');
    contentContainer.innerHTML = html;
    contentContainer.classList.add('active');
    
    // Add click events for parts
    document.querySelectorAll('#content .part').forEach(span => {
        span.addEventListener('click', () => {
            const partName = span.textContent;
            const partInfo = span.dataset.info;
            showBlueprint(partName, partInfo, name);
        });
        span.style.cursor = 'pointer';
    });
    
    // Display SVG diagram
    if (obj.svg) {
        const diagramContainer = document.getElementById('diagram');
        diagramContainer.innerHTML = obj.svg;
        
        // Add click events for SVG parts
        document.querySelectorAll('#diagram .part').forEach(g => {
            g.addEventListener('click', () => {
                const partName = g.dataset.name || g.textContent || 'Part';
                const partInfo = g.dataset.info || 'Detailed component specification';
                showBlueprint(partName, partInfo, name);
            });
            g.style.cursor = 'pointer';
        });
        
        if (obj.animation) {
            const animateBtn = document.getElementById('animateBtn');
            if (animateBtn) {
                animateBtn.addEventListener('click', () => {
                    const piston = document.querySelector('.piston');
                    piston.classList.toggle('animate');
                });
            }
        }
    }
}

// Three.js initialization removed - focusing on SVG diagrams
console.log('ANATOMY website loaded with ' + Object.keys(data).length + ' items');